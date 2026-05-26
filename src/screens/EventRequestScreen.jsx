import {
  Calendar,
  ChevronDown,
  Clock,
  LayoutList,
  Mail,
  Minus,
  Phone,
  Plus,
  UserRound,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import { useMemo, useState } from "react";
import { AppShell, Header } from "../components/Layout.jsx";
import { FormField, StepIndicator } from "../components/FormComponents.jsx";
import { PrimaryButton } from "../components/Primitives.jsx";
import { PackageMenuPreview } from "../components/VenueComponents.jsx";
import {
  estimateRequestTotal,
  getAvailabilityForSlot,
} from "../data/recommendations.js";

const budgetRanges = [
  "Under ֏10,000",
  "֏10,000 – 15,000",
  "֏15,000 – 20,000",
  "֏20,000 – 30,000",
  "֏30,000+",
];

const seatingLayouts = [
  "Banquet tables",
  "Cocktail standing",
  "Boardroom",
  "Theater seating",
  "Family-style tables",
];

const confirmationMethods = ["Phone call", "WhatsApp", "Email"];

export default function EventRequestScreen({
  venue,
  request,
  onBack,
  onChange,
  onContinue,
}) {
  const [attemptedSubmit, setAttemptedSubmit] = useState(false);
  const updateRequest = (key, value) => onChange({ ...request, [key]: value });

  const selectedSpace =
    venue.spaces.find((space) => space.id === request.spaceId) || venue.spaces[0];
  const selectedPackage =
    venue.packages.find((item) => item.id === request.packageId) || venue.packages[0];
  const orderedPackages = [
    ...venue.packages.filter((item) => item.eventType === request.eventTypeId),
    ...venue.packages.filter((item) => item.eventType !== request.eventTypeId),
  ];
  const slotStatus = getAvailabilityForSlot(venue, request.date, request.time);
  const estimate = estimateRequestTotal(venue, request);

  const errors = useMemo(() => {
    const nextErrors = {};
    if (!request.eventType) nextErrors.eventType = "Please select an event type.";
    if (!request.date) nextErrors.date = "Please select a date.";
    if (!request.time) nextErrors.time = "Please select a time.";
    if (!request.phone.trim()) nextErrors.phone = "Please enter your phone number.";
    if (!request.contactName.trim()) nextErrors.contactName = "Please enter your name.";
    if (!request.spaceId) nextErrors.spaceId = "Please select an event space.";
    if (!request.packageId) nextErrors.packageId = "Please select a package.";
    if (selectedSpace && Number(request.guests) > selectedSpace.maxGuests) {
      nextErrors.guests = "Guest count is above this space capacity.";
    }
    if (selectedSpace && Number(request.guests) < selectedSpace.minGuests) {
      nextErrors.guests = "Guest count is below this space minimum.";
    }
    if (selectedPackage && Number(request.guests) < selectedPackage.minGuests) {
      nextErrors.packageId = `This package requires at least ${selectedPackage.minGuests} guests.`;
    }
    if (["booked", "blocked"].includes(slotStatus.status)) {
      nextErrors.time = "Selected time is not available.";
    }
    if (!request.availabilityAcknowledged) {
      nextErrors.availabilityAcknowledged =
        "Please confirm that the venue must approve availability.";
    }
    return nextErrors;
  }, [request, selectedPackage, selectedSpace, slotStatus.status]);

  const showError = (field) =>
    attemptedSubmit && errors[field] ? (
      <span className="validation-message">{errors[field]}</span>
    ) : null;

  const changeGuests = (amount) => {
    updateRequest("guests", Math.max(1, Number(request.guests) + amount));
  };

  const submitForm = (event) => {
    event.preventDefault();
    setAttemptedSubmit(true);
    if (!Object.keys(errors).length) onContinue();
  };

  return (
    <AppShell className="event-request-screen">
      <Header
        title=""
        showBack
        onBack={onBack}
        rightAction={<span className="header-spacer" aria-hidden="true" />}
      />

      <section className="request-title">
        <h1>Request an Event</h1>
        <p>{venue.displayName || venue.name}</p>
      </section>

      <StepIndicator currentStep={1} />

      <form className="event-form" onSubmit={submitForm}>
        <div className="event-form__fields">
        <div className="form-section-title">
          <h2>Event details</h2>
        </div>

        <FormField label="Venue">
          <span className="field-with-icon">
            <input type="text" value={venue.displayName || venue.name} readOnly />
          </span>
        </FormField>

        <FormField label="Event Type">
          <span className="field-with-icon">
            <Users size={17} />
            <select
              value={request.eventTypeId}
              onChange={(event) => {
                const eventTypeId = event.target.value;
                const label =
                  {
                    corporate: "Corporate Event",
                    birthdays: "Birthday",
                    celebrations: "Celebration",
                    private: "Private Gathering",
                    family: "Family Gathering",
                    rooftop: "Rooftop Event",
                  }[eventTypeId] || "Event";
                const nextPackage =
                  venue.packages.find((item) => item.eventType === eventTypeId) ||
                  venue.packages[0];
                onChange({
                  ...request,
                  eventTypeId,
                  eventType: label,
                  packageId: nextPackage?.id || request.packageId,
                });
              }}
            >
              {[
                ["corporate", "Corporate Event"],
                ["birthdays", "Birthday"],
                ["celebrations", "Celebration"],
                ["private", "Private Gathering"],
                ["family", "Family Gathering"],
                ["rooftop", "Rooftop Event"],
              ].map(([id, label]) => (
                <option key={id} value={id}>
                  {label}
                </option>
              ))}
            </select>
            <ChevronDown size={17} />
          </span>
          {showError("eventType")}
        </FormField>

        <div className="two-column-fields">
          <FormField label="Date">
            <span className="field-with-icon">
              <input
                type="text"
                value={request.date}
                onChange={(event) => updateRequest("date", event.target.value)}
              />
              <Calendar size={17} />
            </span>
            {showError("date")}
          </FormField>
          <FormField label="Time">
            <span className="field-with-icon">
              <input
                type="text"
                value={request.time}
                onChange={(event) => updateRequest("time", event.target.value)}
              />
              <Clock size={17} />
            </span>
            {showError("time")}
          </FormField>
        </div>

        <div className={`availability-inline availability-inline--${slotStatus.status}`}>
          {slotStatus.label} for selected date and time
        </div>

        <FormField label="Guest Count">
          <span className="guest-control">
            <button type="button" onClick={() => changeGuests(-1)}>
              <Minus size={16} />
            </button>
            <strong>{request.guests}</strong>
            <button type="button" onClick={() => changeGuests(1)}>
              <Plus size={16} />
            </button>
          </span>
          {selectedSpace ? (
            <span className="field-note">
              {selectedSpace.name}: {selectedSpace.minGuests}–{selectedSpace.maxGuests} guests
            </span>
          ) : null}
          {showError("guests")}
        </FormField>

        <FormField label="Event Space">
          <span className="field-with-icon">
            <LayoutList size={17} />
            <select
              value={request.spaceId}
              onChange={(event) => updateRequest("spaceId", event.target.value)}
            >
              {venue.spaces.map((space) => (
                <option key={space.id} value={space.id}>
                  {space.name} ({space.minGuests}–{space.maxGuests})
                </option>
              ))}
            </select>
            <ChevronDown size={17} />
          </span>
          {showError("spaceId")}
        </FormField>

        <FormField label="Package">
          <span className="field-with-icon">
            <UtensilsCrossed size={17} />
            <select
              value={request.packageId}
              onChange={(event) => updateRequest("packageId", event.target.value)}
            >
              {orderedPackages.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} - ֏{item.pricePerPerson.toLocaleString("en-US")} / person
                </option>
              ))}
            </select>
            <ChevronDown size={17} />
          </span>
          {selectedPackage ? (
            <span className="field-note">
              {selectedPackage.includes.join(" • ")}
            </span>
          ) : null}
          <PackageMenuPreview menuPackage={selectedPackage} />
          {showError("packageId")}
        </FormField>

        <div className="two-column-fields">
          <FormField label="Budget Range">
            <span className="field-with-icon">
              <select
                value={request.budgetRange}
                onChange={(event) =>
                  updateRequest("budgetRange", event.target.value)
                }
              >
                {budgetRanges.map((range) => (
                  <option key={range}>{range}</option>
                ))}
              </select>
              <ChevronDown size={17} />
            </span>
          </FormField>
          <FormField label="Seating">
            <span className="field-with-icon">
              <select
                value={request.seatingLayout}
                onChange={(event) =>
                  updateRequest("seatingLayout", event.target.value)
                }
              >
                {seatingLayouts.map((layout) => (
                  <option key={layout}>{layout}</option>
                ))}
              </select>
              <ChevronDown size={17} />
            </span>
          </FormField>
        </div>

        <div className="estimate-card">
          <span>Estimated total</span>
          <strong>֏{estimate.total.toLocaleString("en-US")}</strong>
          <small>
            Deposit estimate: ֏{estimate.deposit.toLocaleString("en-US")} ({estimate.depositPercent}%)
          </small>
        </div>

        <div className="form-section-title">
          <h2>Confirmation contact</h2>
        </div>

        <FormField label="Full Name">
          <span className="field-with-icon">
            <UserRound size={17} />
            <input
              type="text"
              value={request.contactName}
              onChange={(event) =>
                updateRequest("contactName", event.target.value)
              }
            />
          </span>
          {showError("contactName")}
        </FormField>

        <div className="two-column-fields">
          <FormField label="Phone Number">
            <span className="field-with-icon">
              <Phone size={17} />
              <input
                type="tel"
                value={request.phone}
                onChange={(event) => updateRequest("phone", event.target.value)}
              />
            </span>
            {showError("phone")}
          </FormField>
          <FormField label="Email (optional)">
            <span className="field-with-icon">
              <Mail size={17} />
              <input
                type="email"
                value={request.email}
                onChange={(event) => updateRequest("email", event.target.value)}
              />
            </span>
          </FormField>
        </div>

        <FormField label="Preferred Confirmation">
          <span className="field-with-icon">
            <select
              value={request.confirmationMethod}
              onChange={(event) =>
                updateRequest("confirmationMethod", event.target.value)
              }
            >
              {confirmationMethods.map((method) => (
                <option key={method}>{method}</option>
              ))}
            </select>
            <ChevronDown size={17} />
          </span>
        </FormField>

        <FormField label="Special Requests">
          <span className="textarea-field">
            <textarea
              value={request.specialRequests}
              maxLength={250}
              onChange={(event) =>
                updateRequest("specialRequests", event.target.value)
              }
            />
            <small>{request.specialRequests.length}/250</small>
          </span>
        </FormField>

        <label className="checkbox-field">
          <input
            type="checkbox"
            checked={request.availabilityAcknowledged}
            onChange={(event) =>
              updateRequest("availabilityAcknowledged", event.target.checked)
            }
          />
          <span>I understand this is a request and the venue must confirm availability.</span>
        </label>
        {showError("availabilityAcknowledged")}

        <PrimaryButton type="submit" className="event-form__submit">
          Review Request
        </PrimaryButton>
        </div>

        <aside className="request-live-summary">
          <span className="eyebrow">Live summary</span>
          <h2>{venue.displayName || venue.name}</h2>
          <div>
            <span>Event</span>
            <strong>{request.eventType}</strong>
          </div>
          <div>
            <span>Space</span>
            <strong>{selectedSpace?.name}</strong>
          </div>
          <div>
            <span>Package</span>
            <strong>{selectedPackage?.name}</strong>
          </div>
          <div>
            <span>Date & time</span>
            <strong>{request.date} at {request.time}</strong>
          </div>
          <div>
            <span>Guests</span>
            <strong>{request.guests}</strong>
          </div>
          <div>
            <span>Estimated total</span>
            <strong>֏{estimate.total.toLocaleString("en-US")}</strong>
          </div>
          <PackageMenuPreview menuPackage={selectedPackage} compact />
        </aside>
      </form>
    </AppShell>
  );
}
