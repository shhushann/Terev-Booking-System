# Terev Booking System

Terev is a mobile-first booking prototype for event-based restaurant and venue reservations in Yerevan. The frontend is a React and Vite app, and the backend is a Python FastAPI service for booking request persistence and restaurant dashboard actions.

## Project Structure

```text
Terev/
  backend/    Python FastAPI booking API
  frontend/   React + Vite user interface
```

## Run Locally

Start the Python API:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

In another terminal, start the frontend:

```bash
cd frontend
npm install
npm run dev
```

The frontend reads `VITE_API_BASE_URL` from `frontend/.env` and defaults to `http://localhost:8000`. If the API is not running, request submission and status updates fall back to `localStorage` so the prototype still works.

## Main Features

- Event type cards on Home open event-specific discovery states.
- Venue discovery supports search, event type, date, time, guest count, district, budget, style, amenities, privacy, rating, indoor/outdoor, availability, and sorting.
- Frontend event-fit scoring ranks venues by capacity, budget, amenities, event suitability, packages, rating, and selected availability slot.
- Venue cards show match score, fit label, warnings, availability, amenities, View Details, and Quick Request.
- Venue details are event-aware and show spaces, packages, menus, entertainment, availability slots, policies, location data, reviews, and similar venues.
- Event request form is prefilled from the selected journey and validates required fields, capacity, package minimums, phone number, acknowledgement, and availability.
- Request review step appears before submission.
- Submitted requests are sent to the Python API and appear in My Requests.
- Request detail page shows status, timeline, venue message, and status-based actions.
- Favorites persist with `localStorage`.
- Profile includes loyalty points and a restaurant dashboard demo.
- Restaurant dashboard can accept, reject, suggest another time, or block a request through the API, with local fallback when offline.

## User Flow

1. Start from Welcome and go to Home.
2. Choose an event type such as Corporate Events or Birthdays.
3. Discovery updates title, helper text, selected event type, filters, ranking, and venue labels.
4. Search or filter by practical needs such as `projector`, `Kentron`, guest count, budget, or availability.
5. Open venue details or use Quick Request.
6. Review packages, availability, policies, and similar venues.
7. Fill the request form, then review the summary.
8. Send the request and view it in My Requests.
9. Favorites remain in `localStorage`; submitted requests are loaded from the Python API when available.

## Mock Data

`frontend/src/data/mockData.js` contains event types, amenities, venues, event spaces, packages, availability slots, policies, loyalty profile, and default request data.

Some venue names and public positioning are based on recognizable Yerevan venues, but capacities, prices, packages, availability, policies, and coordinates are demo estimates for prototype use.

`backend/app/seed.py` contains the demo booking requests used when no JSON store exists yet. Runtime request data is written to `backend/data/requests.json`, which is intentionally ignored by Git.

## Recommendation Logic

`frontend/src/data/recommendations.js` contains the frontend scoring logic. It is not a trained ML model yet. It acts as an explainable prototype recommender that scores venues by:

- Guest capacity fit
- Budget fit
- Required and preferred amenities
- Event type suitability
- Package availability
- Rating
- District fit
- Slot availability

## Backend API

- `GET /health`
- `GET /api/venues`
- `GET /api/requests`
- `GET /api/requests/{request_id}`
- `POST /api/requests`
- `PATCH /api/requests/{request_id}/status`

## Future Backend Plan

- Move venues, spaces, packages, and availability from frontend mock data into the backend.
- Replace JSON-file request storage with a database.
- Replace mock availability with venue-managed calendar slots.
- Add authentication for guests and restaurant partners.
- Train a recommendation model using request history, conversion, ratings, event types, and venue response outcomes.
- Add payment/deposit integration after venue confirmation.
- Add map search using stored latitude and longitude.
