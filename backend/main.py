"""
Vivahams RSVP API
FastAPI + PostgreSQL backend for api.vivahams.com

Install deps:
  pip install fastapi uvicorn[standard] psycopg2-binary python-dotenv

Run locally:
  uvicorn main:app --reload --port 8000

Production (systemd or supervisor):
  uvicorn main:app --host 0.0.0.0 --port 8000 --workers 2
"""

import csv
import hashlib
import io
import os
import re
from datetime import datetime, timezone
from typing import Optional

import psycopg2
import psycopg2.extras
from dotenv import load_dotenv
from fastapi import Depends, FastAPI, HTTPException, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel, EmailStr, field_validator

load_dotenv()

# ── Config ────────────────────────────────────────────────────────────────────

DATABASE_URL = os.environ["DATABASE_URL"]   # postgres://user:pass@host:5432/dbname
ADMIN_TOKEN  = os.environ["ADMIN_TOKEN"]    # a strong random secret, set per deployment

# Wedding IDs that are allowed to submit RSVPs (prevents random submissions)
ALLOWED_WEDDING_IDS: set[str] = set(
    os.environ.get("ALLOWED_WEDDING_IDS", "sh").split(",")
)

# ── App + CORS ─────────────────────────────────────────────────────────────────

app = FastAPI(title="Vivahams RSVP API", docs_url=None, redoc_url=None)

app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=r"https://(.*\.)?vivahams\.com",   # all subdomains
    allow_methods=["GET", "POST", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization"],
    max_age=3600,
)

# ── DB ─────────────────────────────────────────────────────────────────────────

def get_conn():
    return psycopg2.connect(DATABASE_URL, cursor_factory=psycopg2.extras.RealDictCursor)


def init_db():
    """Create the rsvps table if it doesn't exist."""
    with get_conn() as conn, conn.cursor() as cur:
        cur.execute("""
            CREATE TABLE IF NOT EXISTS rsvps (
                id           SERIAL PRIMARY KEY,
                wedding_id   TEXT NOT NULL,
                name         TEXT NOT NULL,
                phone        TEXT,
                email        TEXT,
                attending    BOOLEAN NOT NULL,
                guests       TEXT,
                message      TEXT,
                submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
                ip_hash      TEXT
            );
            CREATE INDEX IF NOT EXISTS idx_rsvps_wedding ON rsvps(wedding_id);
        """)


@app.on_event("startup")
def startup():
    init_db()


# ── Auth ───────────────────────────────────────────────────────────────────────

bearer = HTTPBearer(auto_error=False)

def require_admin(creds: Optional[HTTPAuthorizationCredentials] = Depends(bearer)):
    if not creds or creds.credentials != ADMIN_TOKEN:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Unauthorized")


# ── Schemas ────────────────────────────────────────────────────────────────────

PHONE_RE = re.compile(r"^[+\d\s\-().]{6,20}$")

class RsvpIn(BaseModel):
    wedding_id: str
    name:       str
    phone:      Optional[str] = None
    email:      Optional[EmailStr] = None
    attending:  bool
    guests:     Optional[str] = None
    message:    Optional[str] = None

    @field_validator("wedding_id")
    @classmethod
    def validate_wedding_id(cls, v: str) -> str:
        v = v.strip().lower()
        if not re.match(r"^[a-z0-9]{1,12}$", v):
            raise ValueError("Invalid wedding_id")
        return v

    @field_validator("name")
    @classmethod
    def validate_name(cls, v: str) -> str:
        v = v.strip()
        if not v or len(v) > 120:
            raise ValueError("Name required and must be ≤120 chars")
        return v

    @field_validator("phone")
    @classmethod
    def validate_phone(cls, v: Optional[str]) -> Optional[str]:
        if v is None:
            return None
        v = v.strip()
        if v and not PHONE_RE.match(v):
            raise ValueError("Invalid phone number")
        return v or None

    @field_validator("message")
    @classmethod
    def validate_message(cls, v: Optional[str]) -> Optional[str]:
        if v is None:
            return None
        return v.strip()[:800] or None   # cap at 800 chars


# ── Routes ─────────────────────────────────────────────────────────────────────

@app.post("/rsvp", status_code=201)
def submit_rsvp(payload: RsvpIn, request: Request):
    """Public — submit an RSVP from the invitation site."""
    if payload.wedding_id not in ALLOWED_WEDDING_IDS:
        raise HTTPException(status_code=422, detail="Unknown wedding ID")

    # Hash IP for privacy (GDPR-friendly — no raw IP stored)
    raw_ip  = request.client.host if request.client else ""
    ip_hash = hashlib.sha256(raw_ip.encode()).hexdigest()[:16] if raw_ip else None

    with get_conn() as conn, conn.cursor() as cur:
        cur.execute(
            """
            INSERT INTO rsvps
              (wedding_id, name, phone, email, attending, guests, message, ip_hash)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
            RETURNING id, submitted_at
            """,
            (
                payload.wedding_id,
                payload.name,
                payload.phone,
                payload.email,
                payload.attending,
                payload.guests if payload.attending else None,
                payload.message,
                ip_hash,
            ),
        )
        row = cur.fetchone()

    return {"id": row["id"], "submitted_at": row["submitted_at"]}


@app.get("/rsvp/{wedding_id}")
def list_rsvps(wedding_id: str, _=Depends(require_admin)):
    """Admin — list all RSVPs for a wedding."""
    with get_conn() as conn, conn.cursor() as cur:
        cur.execute(
            """
            SELECT id, name, phone, email, attending, guests, message, submitted_at
            FROM rsvps
            WHERE wedding_id = %s
            ORDER BY submitted_at DESC
            """,
            (wedding_id.lower(),),
        )
        rows = cur.fetchall()

    return [dict(r) for r in rows]


@app.get("/rsvp/{wedding_id}/export")
def export_rsvps(wedding_id: str, _=Depends(require_admin)):
    """Admin — download RSVPs as CSV."""
    with get_conn() as conn, conn.cursor() as cur:
        cur.execute(
            """
            SELECT id, name, phone, email, attending, guests, message, submitted_at
            FROM rsvps
            WHERE wedding_id = %s
            ORDER BY submitted_at DESC
            """,
            (wedding_id.lower(),),
        )
        rows = cur.fetchall()

    output = io.StringIO()
    writer = csv.DictWriter(
        output,
        fieldnames=["id", "name", "phone", "email", "attending", "guests", "message", "submitted_at"],
        extrasaction="ignore",
    )
    writer.writeheader()
    for r in rows:
        writer.writerow({**dict(r), "attending": "Yes" if r["attending"] else "No"})

    filename = f"rsvp-{wedding_id}-{datetime.now(timezone.utc).date()}.csv"
    return StreamingResponse(
        io.BytesIO(output.getvalue().encode()),
        media_type="text/csv",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'},
    )


@app.delete("/rsvp/{rsvp_id}", status_code=204)
def delete_rsvp(rsvp_id: int, _=Depends(require_admin)):
    """Admin — delete a single RSVP by ID."""
    with get_conn() as conn, conn.cursor() as cur:
        cur.execute("DELETE FROM rsvps WHERE id = %s RETURNING id", (rsvp_id,))
        if cur.fetchone() is None:
            raise HTTPException(status_code=404, detail="RSVP not found")


@app.get("/health")
def health():
    return {"status": "ok"}
