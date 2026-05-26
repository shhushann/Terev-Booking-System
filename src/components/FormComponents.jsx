import { Check } from "lucide-react";

export function StepIndicator({ currentStep = 1 }) {
  const steps = [
    { number: 1, label: "Details" },
    { number: 2, label: "Your Info" },
    { number: 3, label: "Review" },
  ];

  return (
    <div className="step-indicator" aria-label="Event request progress">
      {steps.map((step, index) => (
        <div
          className={`step-indicator__item ${
            currentStep === step.number ? "is-active" : ""
          } ${currentStep > step.number ? "is-complete" : ""}`}
          key={step.number}
        >
          <span className="step-indicator__number">
            {currentStep > step.number ? <Check size={14} /> : step.number}
          </span>
          <small>{step.label}</small>
          {index === steps.length - 1 ? null : (
            <span className="step-indicator__connector" aria-hidden="true" />
          )}
        </div>
      ))}
    </div>
  );
}

export function FormField({ label, children, hint }) {
  return (
    <label className="form-field">
      <span className="form-field__label">{label}</span>
      {children}
      {hint ? <span className="form-field__hint">{hint}</span> : null}
    </label>
  );
}

export function RequestSummaryCard({ venue, request }) {
  const selectedSpace = venue.spaces.find((space) => space.id === request.spaceId);
  const selectedPackage =
    venue.packages?.find((packageItem) => packageItem.id === request.packageId) ||
    venue.menuPackages?.find((menuPackage) => menuPackage.id === request.menuPackageId);
  const menuSummary = selectedPackage?.sampleMenu?.sections
    ?.slice(0, 4)
    .map((section) => section.title)
    .join(", ");
  const rows = [
    ["Venue", venue.name],
    ["Date & Time", `${request.date} at ${request.time}`],
    ["Guests", request.guests],
    ["Event Type", request.eventType],
    ["Event Space", selectedSpace?.name || "Venue recommended"],
    ["Package", selectedPackage?.name || request.budgetRange],
    ["Approx. Menu", menuSummary || "Venue recommended menu"],
    ["Music", request.musicOption],
    ["Budget Range", `${request.budgetRange} per person`],
    ["Contact", `${request.contactName} • ${request.phone}`],
    ["Email", request.email],
    ["Confirmation", request.confirmationMethod],
  ];

  return (
    <section className="request-summary-card">
      <h2>Request Summary</h2>
      {rows.map(([label, value]) => (
        <div className="request-summary-card__row" key={label}>
          <span>{label}</span>
          <strong>{value}</strong>
        </div>
      ))}
    </section>
  );
}
