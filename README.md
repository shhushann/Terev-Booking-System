# Terev Booking System

Terev is an event booking prototype for restaurants and venues in Yerevan. It is split into two parts:

- `frontend/`: the React and Vite app that users interact with.
- `backend/`: the Python FastAPI service that stores booking requests and handles restaurant dashboard status updates.

The frontend still contains the venue catalogue and recommendation logic for this prototype. The backend is the source of truth for submitted booking requests.

## Project Structure

```text
Terev/
  backend/
    app/
      main.py              FastAPI routes and app setup
      models.py            Request validation models
      seed.py              Demo booking requests
      storage.py           JSON-file request persistence
      venue_catalog.py     Lightweight venue list for API responses
    data/
      .gitkeep             Keeps the runtime data folder in Git
    requirements.txt       Python dependencies

  frontend/
    src/
      api/bookingApi.js    Frontend client for the Python API
      data/                Mock venue data and recommendation logic
      screens/             App screens
      components/          Reusable UI components
      styles/global.css    App styling
    package.json           Frontend scripts and dependencies
    vite.config.js         Vite config
```

## What Each Part Does

### Frontend

The frontend is a mobile-first React app. It handles:

- browsing event-ready venues
- filtering by event type, date, time, guest count, budget, location, and amenities
- ranking venues with the prototype recommendation logic
- showing venue details, packages, policies, galleries, and availability
- collecting and reviewing booking request details
- showing My Requests, request details, favorites, profile, and restaurant dashboard screens

Important frontend files:

- `frontend/src/App.jsx`: main app state and screen navigation
- `frontend/src/api/bookingApi.js`: calls the Python backend
- `frontend/src/data/mockData.js`: venue, event, package, and demo profile data
- `frontend/src/data/recommendations.js`: venue ranking and pricing helper logic
- `frontend/src/screens/`: page-level screens

### Backend

The backend is a Python FastAPI app. It handles:

- listing booking requests
- creating booking requests
- updating request status from the restaurant dashboard
- returning a small venue list
- storing runtime request data in `backend/data/requests.json`

`backend/data/requests.json` is ignored by Git because it is local runtime data. If the file does not exist, the API starts from the demo requests in `backend/app/seed.py`.

## Requirements

- Python 3.10 or newer
- Node.js and npm

## Run The Backend

From the project root:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Backend URLs:

- API: `http://127.0.0.1:8000`
- Health check: `http://127.0.0.1:8000/health`
- API docs: `http://127.0.0.1:8000/docs`

## Run The Frontend

Open a second terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://127.0.0.1:5173
```

The frontend uses `VITE_API_BASE_URL` from `frontend/.env` if present. Without that file, it defaults to:

```text
http://localhost:8000
```

Example `frontend/.env`:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

## API Endpoints

```text
GET    /health
GET    /api/venues
GET    /api/requests
GET    /api/requests/{request_id}
POST   /api/requests
PATCH  /api/requests/{request_id}/status
```

## Request Flow

1. A user chooses an event type on the frontend.
2. The frontend ranks venues using `frontend/src/data/recommendations.js`.
3. The user opens a venue and fills the event request form.
4. The review screen sends the request through `frontend/src/api/bookingApi.js`.
5. The backend validates the payload and stores it in `backend/data/requests.json`.
6. My Requests loads requests from the backend.
7. The restaurant dashboard updates request status through the backend.

If the backend is not running, the frontend falls back to `localStorage` so the prototype can still be clicked through.

## Useful Commands

Backend syntax check:

```bash
python3 -m compileall backend/app
```

Frontend production build:

```bash
cd frontend
npm run build
```

Reset local backend request data:

```bash
rm -f backend/data/requests.json
```

## Current Prototype Notes

- Venue data currently lives in the frontend.
- Booking requests are handled by the Python backend.
- Runtime request storage is JSON-file based, not a database yet.
- Authentication is not implemented yet.
- Payments and deposit collection are not implemented yet.
- The recommendation system is rule-based, not a trained machine learning model.

## Future Improvements

- Move venues, spaces, packages, and availability into the backend.
- Replace JSON-file request storage with a database.
- Add authentication for guests and restaurant partners.
- Add restaurant-owned availability management.
- Add payment or deposit integration after venue confirmation.
- Train recommendations using real request, booking, rating, and conversion data.
