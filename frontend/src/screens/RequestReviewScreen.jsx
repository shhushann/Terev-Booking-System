import { AppShell, Header } from "../components/Layout.jsx";
import { RequestSummaryCard } from "../components/FormComponents.jsx";
import { PrimaryButton, SecondaryButton } from "../components/Primitives.jsx";
import { PackageMenuPreview } from "../components/VenueComponents.jsx";
import { estimateRequestTotal } from "../data/recommendations.js";

export default function RequestReviewScreen({
  venue,
  request,
  onBack,
  onSubmit,
  isSubmitting = false,
}) {
  const estimate = estimateRequestTotal(venue, request);
  const selectedSpace = venue.spaces.find((space) => space.id === request.spaceId);
  const selectedPackage = estimate.selectedPackage;

  return (
    <AppShell className="request-review-screen">
      <Header
        title="Review"
        showBack
        onBack={onBack}
        rightAction={<span className="header-spacer" aria-hidden="true" />}
      />

      <section className="request-title">
        <h1>Review your request</h1>
        <p>Check the details before sending to the venue.</p>
      </section>

      <div className="step-indicator step-indicator--review">
        <div className="step-indicator__item is-complete">
          <span className="step-indicator__number">1</span>
          <small>Details</small>
          <span className="step-indicator__connector" />
        </div>
        <div className="step-indicator__item is-active">
          <span className="step-indicator__number">2</span>
          <small>Review</small>
          <span className="step-indicator__connector" />
        </div>
        <div className="step-indicator__item">
          <span className="step-indicator__number">3</span>
          <small>Sent</small>
        </div>
      </div>

      <RequestSummaryCard venue={venue} request={request} />

      <section className="review-estimate-card">
        <h2>Price Estimate</h2>
        <div>
          <span>Event Space</span>
          <strong>{selectedSpace?.name || "Venue recommended"}</strong>
        </div>
        <div>
          <span>Package</span>
          <strong>{selectedPackage?.name}</strong>
        </div>
        <div>
          <span>Price per person</span>
          <strong>֏{estimate.pricePerPerson.toLocaleString("en-US")}</strong>
        </div>
        <div>
          <span>Estimated total</span>
          <strong>֏{estimate.total.toLocaleString("en-US")}</strong>
        </div>
        <div>
          <span>Deposit requirement</span>
          <strong>
            ֏{estimate.deposit.toLocaleString("en-US")} ({estimate.depositPercent}%)
          </strong>
        </div>
        <PackageMenuPreview menuPackage={selectedPackage} />
      </section>

      <section className="review-estimate-card">
        <h2>Venue Terms</h2>
        <div>
          <span>Response time</span>
          <strong>{venue.responseTime}</strong>
        </div>
        <div>
          <span>Cancellation</span>
          <strong>{venue.policies.cancellationPolicy}</strong>
        </div>
        <div>
          <span>Venue contact</span>
          <strong>{request.confirmationMethod}</strong>
        </div>
      </section>

      <div className="confirmation-actions">
        <SecondaryButton className="secondary-button--outline" onClick={onBack}>
          Edit Details
        </SecondaryButton>
        <PrimaryButton tone="green" onClick={onSubmit} disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send Request"}
        </PrimaryButton>
      </div>
    </AppShell>
  );
}
