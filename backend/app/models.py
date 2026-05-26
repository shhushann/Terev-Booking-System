from __future__ import annotations

from typing import Any

from pydantic import BaseModel, Field


class BookingRequestCreate(BaseModel):
    venueId: str = Field(..., min_length=1)
    packageId: str = ""
    eventTypeId: str = ""
    eventType: str = Field(..., min_length=1)
    date: str = Field(..., min_length=1)
    time: str = Field(..., min_length=1)
    guests: int = Field(..., ge=1)
    spaceId: str = ""
    budgetRange: str = ""
    menuPackageId: str = ""
    musicOption: str = ""
    seatingLayout: str = ""
    confirmationMethod: str = "Phone call"
    contactName: str = Field(..., min_length=1)
    email: str = ""
    phone: str = Field(..., min_length=1)
    flexibleDate: bool = False
    specialRequests: str = ""
    availabilityAcknowledged: bool = False
    estimatedTotal: int | None = None
    depositAmount: int | None = None

    class Config:
        extra = "allow"


class BookingRequest(BookingRequestCreate):
    id: str
    status: str = "Pending"
    createdAt: str
    venueMessage: str = (
        "The venue is reviewing your request and will reply through your "
        "selected confirmation method."
    )


class RequestStatusUpdate(BaseModel):
    status: str = Field(..., min_length=1)
    venueMessage: str | None = None


def to_plain_dict(model: BaseModel) -> dict[str, Any]:
    if hasattr(model, "model_dump"):
        return model.model_dump()
    return model.dict()
