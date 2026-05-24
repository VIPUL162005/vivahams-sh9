# Vivahams — Digital Wedding Invitation

A full-stack digital wedding invitation platform built with **React + Vite** (frontend) and **FastAPI + PostgreSQL** (backend). Designed to be elegant, mobile-first, and fully configurable for any wedding.

---

## Features

- **Animated cover** — Temple-door or slide-up entrance animation with optional background audio
- **Our Story** — Couple's narrative section
- **Events Timeline** — Full ceremony schedule (Haldi, Mehandi, Pellikuthuru, Engagement, Muhurtham, Reception)
- **Photo Gallery** — Responsive masonry-style gallery with configurable spans
- **RSVP Form** — Full-featured form with attendance toggle, guest count, message, retry logic, and success/error states
- **Venue** — Location details and map link
- **Countdown** — Live countdown to the wedding date
- **Contact** — Phone, email, and Instagram links
- **Share Invitation** — Web Share API / copy-link support
- **Live Stream** — Embeddable live stream link (toggled when available)
- **Background Music** — Temple music player with mute toggle
- **Radial Navigation Menu** — Smooth animated section-jump menu
- **Theme System** — CSS variable-based theming; primary palette configurable at runtime
- **Admin Panel** — Password-protected RSVP dashboard with CSV export (`/admin.html`)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend framework | React 19 |
| Build tool | Vite 5 |
| Animation | Framer Motion 12 |
| Styling | Tailwind CSS 4 + CSS variables |
| Backend | FastAPI |
| Database | PostgreSQL (via psycopg2) |
| Deployment | Any static host (frontend) + uvicorn (backend) |

---

## Project Structure

```
├── wedding-invitation/      # React frontend (Vite)
│   ├── src/
│   │   ├── config.js        # ← All wedding details live here
│   │   ├── App.jsx          # Root component, section routing
│   │   ├── components/
│   │   │   ├── Cover.jsx
│   │   │   ├── Menu.jsx
│   │   │   ├── RadialMenu.jsx
│   │   │   ├── TempleMusic.jsx
│   │   │   ├── Bell.jsx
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
│   │   └── index.css        # Global CSS variables / design tokens
│   ├── public/
│   │   └── assets/          # Images, audio (song.mpeg, gallery photos)
│   ├── admin.html           # Standalone RSVP admin dashboard
│   ├── intake-form.html     # Internal intake form
│   └── vite.config.js
└── backend/
    └── main.py              # FastAPI RSVP API
```

---

## Quick Start

### Frontend

```bash
cd wedding-invitation
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

```bash
npm run build    # production build → dist/
npm run preview  # preview the production build
```

### Backend

```bash
# Install dependencies
pip install fastapi uvicorn[standard] psycopg2-binary python-dotenv

# Set environment variables (create a .env file)
DATABASE_URL=postgres://user:pass@host:5432/dbname
ADMIN_TOKEN=your-strong-secret-token
ALLOWED_WEDDING_IDS=sh   # comma-separated list of allowed wedding IDs

# Run locally
uvicorn main:app --reload --port 8000

# Production
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 2
```

---

## Configuration

Everything about the wedding is controlled in a **single file**: `wedding-invitation/src/config.js`

```js
export const WEDDING_CONFIG = {
  groom:       "CHENNA",
  bride:       "BRUNDA",
  dateDay:     "24",
  dateMonth:   "JUN",
  dateYear:    "2026",
  dateISO:     "2026-06-24T18:00:00",
  day:         "Wednesday",
  time:        "6:00 PM Onwards",
  venue:       "Pushpa Raj Function Hall",
  location:    "Kurnool, Andhra Pradesh, India",
  rsvpDeadline: "June 1, 2026",

  weddingId:    'sh',                           // unique identifier for this wedding
  rsvpEndpoint: 'https://api.vivahams.com/rsvp',

  backgroundScroll: { hiddenOpacity: 0.09 },   // background dimming after hero sections

  contact: {
    phone1:    "+91 9980212543",
    phone2:    "+91 9177596446",
    email:     "hello@sh4.vivahams.com",
    instagram: "@BrundaChenna"
  },

  dressCode:       "Cocktail / Festive",
  liveStreamUrl:   '',       // set when stream link is ready
  liveStreamStart: '9:30 AM IST',

  galleryPhotos: [
    { src: '/assets/g1.webp', alt: 'Caption', span: 'wide' },
    // span options: 'wide' | 'tall' | 'normal'
  ],

  events: [
    {
      date: 'June 24, 2026',
      name: 'Muhurtham',
      time: '9:30 AM – 1:00 PM',
      venue: 'Pushpa Raj Function Hall',
      description: '...',
      image: '/assets/muhurtham.webp',
      alt: 'Muhurtham Ceremony',
    },
    // add more events as needed
  ],
}
```

---

## Backend API

Base URL: `https://api.vivahams.com`

### `POST /rsvp`
Submit an RSVP. Public endpoint.

**Request body**
```json
{
  "wedding_id": "sh",
  "name": "Guest Name",
  "phone": "+91 9000000000",
  "email": "guest@example.com",
  "attending": true,
  "guests": "2",
  "message": "Can't wait!"
}
```

**Response** `201 Created`
```json
{ "id": 42 }
```

---

### `GET /rsvps?wedding_id=sh` *(admin)*
List all RSVPs for a wedding. Requires `Authorization: Bearer <ADMIN_TOKEN>`.

### `GET /rsvps/export?wedding_id=sh` *(admin)*
Download RSVPs as a CSV file.

### `DELETE /rsvps/{id}?wedding_id=sh` *(admin)*
Delete a single RSVP entry.

---

## Database Schema

```sql
CREATE TABLE rsvps (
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
```

The table is created automatically on first startup via `init_db()`.

---

## Environment Variables

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | Yes | PostgreSQL connection string |
| `ADMIN_TOKEN` | Yes | Bearer token for admin endpoints |
| `ALLOWED_WEDDING_IDS` | No | Comma-separated list of valid wedding IDs (default: `sh`) |

---

## Admin Dashboard

Open `/admin.html` in a browser (served as a static file alongside the invitation).

- Authenticate with the `ADMIN_TOKEN`
- View all RSVPs in a table (attending / declining counts)
- Export to CSV
- Delete individual entries

---

## Reusing for Another Wedding

1. Update all fields in `src/config.js`
2. Replace gallery images in `public/assets/`
3. Set a new `weddingId` and add it to `ALLOWED_WEDDING_IDS` on the backend
4. Deploy frontend to any static host (Netlify, Vercel, Cloudflare Pages, etc.)
5. Deploy backend with updated environment variables

---

## License

Private project — all rights reserved.
