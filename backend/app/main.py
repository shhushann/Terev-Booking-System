from __future__ import annotations

import os
import re
from datetime import datetime, timezone
from typing import Any

from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware

from .models import BookingRequestCreate, RequestStatusUpdate, to_plain_dict
from .storage import load_requests, save_requests
from .venue_catalog import VENUE_CATALOG

DEFAULT_VENUE_MESSAGE = (
    "The venue is reviewing your request and will reply through your selected "
    "confirmation method."
)


def cors_origins() -> list[str]:
    raw_origins = os.getenv(
        "TEREV_CORS_ORIGINS",
        ",".join(
            [
                "http://localhost:5173",
                "http://127.0.0.1:5173",
                "http://localhost:5174",
                "http://127.0.0.1:5174",
            ]
        ),
    )
    return [origin.strip() for origin in raw_origins.split(",") if origin.strip()]


app = FastAPI(
    title="Terev Booking API",
    version="0.1.0",
    description="Python API for Terev event booking requests.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins(),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/venues")
def list_venues() -> list[dict[str, str]]:
    return VENUE_CATALOG


@app.get("/api/requests")
def list_requests() -> list[dict[str, Any]]:
    return load_requests()


@app.get("/api/requests/{request_id}")
def get_request(request_id: str) -> dict[str, Any]:
    for booking_request in load_requests():
        if booking_request.get("id") == request_id:
            return booking_request

    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Request not found")


@app.post("/api/requests", status_code=status.HTTP_201_CREATED)
def create_request(payload: BookingRequestCreate) -> dict[str, Any]:
    requests = load_requests()
    request_data = to_plain_dict(payload)

    for reserved_key in ("id", "status", "createdAt", "venueMessage"):
        request_data.pop(reserved_key, None)

    booking_request = {
        **request_data,
        "id": build_request_id(requests),
        "status": "Pending",
        "createdAt": datetime.now(timezone.utc).isoformat(),
        "venueMessage": DEFAULT_VENUE_MESSAGE,
    }

    requests.insert(0, booking_request)
    save_requests(requests)
    return booking_request


@app.patch("/api/requests/{request_id}/status")
def update_request_status(
    request_id: str,
    payload: RequestStatusUpdate,
) -> dict[str, Any]:
    requests = load_requests()
    update_data = to_plain_dict(payload)

    for index, booking_request in enumerate(requests):
        if booking_request.get("id") != request_id:
            continue

        updated_request = {
            **booking_request,
            "status": update_data["status"],
        }
        if update_data.get("venueMessage") is not None:
            updated_request["venueMessage"] = update_data["venueMessage"]

        requests[index] = updated_request
        save_requests(requests)
        return updated_request

    raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Request not found")


def build_request_id(requests: list[dict[str, Any]]) -> str:
    year = datetime.now(timezone.utc).year
    highest_sequence = 123

    for booking_request in requests:
        request_id = str(booking_request.get("id", ""))
        match = re.match(r"TRV-\d{4}-(\d+)$", request_id)
        if match:
            highest_sequence = max(highest_sequence, int(match.group(1)))

    return f"TRV-{year}-{highest_sequence + 1:05d}"
