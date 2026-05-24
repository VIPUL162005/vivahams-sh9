# Vivahams — Wedding Invitation

A full-stack digital wedding invitation for **Chenna & Brunda** (June 24, 2026), built with React + Vite on the frontend and a FastAPI + PostgreSQL backend for RSVP management.

---

## Project Structure

```
sh_new/
├── wedding-invitation/   # React frontend (Vite)
│   ├── src/
│   │   ├── config.js           # All wedding-specific data (names, dates, events, etc.)
│   │   ├── App.jsx             # Root component — renders all sections
│   │   ├── components/
│   │   │   ├── Cover.jsx           # Full-screen cover / landing
│   │   │   ├── Bell.jsx            # Animated bell accent
│   │   │   ├── CornerOverlay.jsx   # Decorative corner ornaments
│   │   │   ├── MainBackground.jsx  # Background image handler
│   │   │   ├── Menu.jsx            # Navigation menu
│   │   │   ├── RadialMenu.jsx      # Radial/circular navigation
│   │   │   ├── TempleMusic.jsx     # Background music player
│   │   │   └── sections/
│   │   │       ├── OurStory.jsx
│   │   │       ├── EventsTimeline.jsx
│   │   │       ├── Gallery.jsx
│   │   │       ├── Rsvp.jsx
│   │   │       ├── Venue.jsx
│   │   │       ├── Countdown.jsx
│   │   │       ├── Contact.jsx
│   │   │       ├── ShareInvitation.jsx
│   │   │       └── LiveStream.jsx
│   ├── public/assets/      # Images, audio (webp/png/mpeg)
│   ├── index.html          # Guest-facing invitation
│   ├── admin.html          # Admin dashboard (RSVP management)
│   └── intake-form.html    # Standalone intake/contact form
└── backend/
    ├── main.py             # FastAPI app (RSVP API)
    └── .env.example        # Environment variable template
```

---

## Frontend

### Tech Stack
- **React 19** + **Vite 5**
- **Tailwind CSS 4**
- **Framer Motion** — page and element animations

### Sections
| Section | Description |
|---|---|
| Cover | Animated landing with couple's names and date |
| Our Story | Couple's story narrative |
| Events Timeline | All pre-wedding & wedding events (Haldi, Mehandi, Engagement, Muhurtham, Reception) |
| Gallery | Photo gallery with masonry layout |
| RSVP | Guest RSVP form (submits to backend API) |
| Venue | Google Maps embedded venue info |
| Countdown | Live countdown timer to the wedding |
| Contact | Phone, email, Instagram contact details |
| Share Invitation | Native share / clipboard copy |
| Live Stream | YouTube live stream embed |

### Configuration

All wedding-specific data lives in a single file — [`src/config.js`](src/config.js):

```js
// src/config.js
export const WEDDING_CONFIG = {
  groom:        "Chenna",
  bride:        "Brunda",
  dateISO:      "2026-06-24T18:00:00",
  venue:        "Pushpa Raj Function Hall",
  location:     "Kurnool, Andhra Pradesh, India",
  rsvpEndpoint: "https://api.vivahams.com/rsvp",
  // ... events, gallery photos, contact info, etc.
}
```

To reuse this for another wedding, edit only `config.js`.

### Local Development

```bash
cd wedding-invitation
npm install
npm run dev        # http://localhost:5173
```

### Build for Production

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build locally
```

---

## Backend

### Tech Stack
- **FastAPI** + **Uvicorn**
- **PostgreSQL** (via `psycopg2`)
- **Pydantic** — request validation

### API Endpoints

| Method | Path | Auth | Description |
|---|---|---|---|
| `POST` | `/rsvp` | None | Submit a guest RSVP |
| `GET` | `/rsvps/{wedding_id}` | Bearer token | List all RSVPs for a wedding |
| `DELETE` | `/rsvps/{id}` | Bearer token | Delete an RSVP |
| `GET` | `/rsvps/{wedding_id}/export` | Bearer token | Export RSVPs as CSV |

### Setup

```bash
cd backend
pip install fastapi "uvicorn[standard]" psycopg2-binary python-dotenv

cp .env.example .env
# Edit .env with your DATABASE_URL and ADMIN_TOKEN
```

### Environment Variables

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string — `postgres://user:pass@host:5432/dbname` |
| `ADMIN_TOKEN` | Secret token for admin endpoints (share with couple for `admin.html`) |
| `ALLOWED_WEDDING_IDS` | Comma-separated list of valid wedding IDs, e.g. `sh` |

Generate a secure token:
```bash
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

### Run Locally

```bash
uvicorn main:app --reload --port 8000
```

### Production

```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 2
```

The backend auto-creates the `rsvps` table on first startup.

### CORS

Configured to allow all `*.vivahams.com` subdomains only.

---

## Admin Dashboard

Open `admin.html` in a browser (hosted alongside the frontend). Enter the `ADMIN_TOKEN` to:
- View all RSVPs
- Delete individual entries
- Export the full guest list as CSV

---

## Security Notes

- `.env` is excluded from git — never commit secrets
- RSVP submissions are validated against `ALLOWED_WEDDING_IDS` to prevent spam
- Guest names, phones, and emails are length-validated server-side
- IP hashes (not raw IPs) are stored for abuse detection
