# Terev Event Reservations

Terev is a mobile-first React and Vite MVP prototype for event-based restaurant and venue reservations in Yerevan. The app focuses on group events such as corporate dinners, birthdays, private gatherings, family celebrations, rooftop events, and larger celebrations.

## Run Locally

```bash
npm install
npm run dev
```

The app fills mobile screens and becomes a wider web app layout on desktop.

## Main Features

- Event type cards on Home open event-specific discovery states.
- Venue discovery supports search, event type, date, time, guest count, district, budget, style, amenities, privacy, rating, indoor/outdoor, availability, and sorting.
- Frontend event-fit scoring ranks venues by capacity, budget, amenities, event suitability, packages, rating, and selected availability slot.
- Venue cards show match score, fit label, warnings, availability, amenities, View Details, and Quick Request.
- Venue details are event-aware and show spaces, packages, menus, entertainment, availability slots, policies, location data, reviews, and similar venues.
- Event request form is prefilled from the selected journey and validates required fields, capacity, package minimums, phone number, acknowledgement, and availability.
- Request review step appears before submission.
- Submitted requests are saved to `localStorage` and appear in My Requests.
- Request detail page shows status, timeline, venue message, and status-based actions.
- Favorites persist with `localStorage`.
- Profile includes loyalty points and a restaurant dashboard demo.
- Restaurant dashboard can accept, reject, suggest another time, or block a request using mock local state.

## User Flow

1. Start from Welcome and go to Home.
2. Choose an event type such as Corporate Events or Birthdays.
3. Discovery updates title, helper text, selected event type, filters, ranking, and venue labels.
4. Search or filter by practical needs such as `projector`, `Kentron`, guest count, budget, or availability.
5. Open venue details or use Quick Request.
6. Review packages, availability, policies, and similar venues.
7. Fill the request form, then review the summary.
8. Send the request and view it in My Requests.
9. Favorites and submitted requests remain after refresh through `localStorage`.

## Mock Data

`src/data/mockData.js` contains event types, amenities, venues, event spaces, packages, availability slots, policies, loyalty profile, and default request data.

Some venue names and public positioning are based on recognizable Yerevan venues, but capacities, prices, packages, availability, policies, and coordinates are demo estimates for prototype use.

## Recommendation Logic

`src/data/recommendations.js` contains the frontend scoring logic. It is not a trained ML model yet. It acts as an explainable prototype recommender that scores venues by:

- Guest capacity fit
- Budget fit
- Required and preferred amenities
- Event type suitability
- Package availability
- Rating
- District fit
- Slot availability

## Future Backend Plan

- Store venues, spaces, packages, availability, and requests in a backend database.
- Replace mock availability with venue-managed calendar slots.
- Add authentication for guests and restaurant partners.
- Train a recommendation model using request history, conversion, ratings, event types, and venue response outcomes.
- Add payment/deposit integration after venue confirmation.
- Add map search using stored latitude and longitude.
