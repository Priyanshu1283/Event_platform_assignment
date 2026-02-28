# Sydney Events Platform

Production-ready MERN stack application showcasing a full event pipeline:
scrape → store → detect changes → display → review → import → tag updates.

## Features
- Automated scraping (Axios + Cheerio) every 6 hours
- Change detection with status tagging
- Google OAuth admin access
- Public event listings with email opt-in
- Admin dashboard for review and import workflow
- MongoDB Atlas ready

## Project Structure
```
event-platform/
  client/
  server/
  README.md
```

## Setup

### 1) Install dependencies
```
cd server
npm install

cd ../client
npm install
```

### 2) Configure environment variables

Server: `server/.env`
```
PORT=5000
MONGO_URI=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
SESSION_SECRET=
SCRAPE_CRON=0 */6 * * *
FRONTEND_URL=http://localhost:5173
```

Client: `client/.env`
```
VITE_API_URL=http://localhost:5000
VITE_GOOGLE_CLIENT_ID=
```

### 3) Run locally
```
cd server
npm run dev

cd ../client
npm run dev
```

## Pipeline Logic
- Scrapers fetch events from Eventbrite and Whatson Sydney
- New events are created with status `new`
- Existing events are compared (title, datetime, venue, description)
- Changes update status to `updated`
- Missing events become `inactive`
- Admin can import events to mark status `imported`

## API Overview
Public:
- `GET /api/events`
- `POST /api/optin`

Protected:
- `POST /api/events/:id/import`

Auth:
- `GET /auth/google`
- `GET /auth/google/callback`
- `GET /auth/logout`
- `GET /auth/me`

## Notes
- Use MongoDB Atlas for production `MONGO_URI`.
- Google OAuth callback URL:
  `http://localhost:5000/auth/google/callback`
