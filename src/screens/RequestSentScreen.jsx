import { Check } from "lucide-react";
import { AppShell } from "../components/Layout.jsx";
import { RequestSummaryCard } from "../components/FormComponents.jsx";
import { PrimaryButton, SecondaryButton } from "../components/Primitives.jsx";
import { SkylineIllustration } from "../components/SkylineIllustration.jsx";

export default function RequestSentScreen({ venue, request, onHome, onViewRequests }) {
  return (
    <AppShell className="request-sent-screen">
      <div className="confirmation-art" aria-hidden="true">
        <span className="confetti confetti--one" />
        <span className="confetti confetti--two" />
        <span className="confetti confetti--three" />
        <span className="confetti confetti--four" />
        <span className="confirmation-check">
          <Check size={42} />
        </span>
        <SkylineIllustration compact />
      </div>

      <section className="confirmation-copy">
        <h1>Your request has been sent!</h1>
        <p>
          Request {request.id} is pending venue confirmation. Expected response:
          {" "}
          {venue.responseTime || "within 24 hours"}.
        </p>
      </section>

      <section className="request-status-card request-status-card--confirmation">
        <span className="request-status-card__badge">Pending venue confirmation</span>
        <h2>{request.id}</h2>
        <p>
          The venue will contact you by {request.confirmationMethod}. Deposits are
          only requested after the venue confirms availability.
        </p>
      </section>

      <RequestSummaryCard venue={venue} request={request} />

      <div className="confirmation-actions">
        <SecondaryButton className="secondary-button--outline" onClick={onViewRequests}>
          View My Requests
        </SecondaryButton>
        <PrimaryButton tone="green" onClick={onHome}>
          Back to Home
        </PrimaryButton>
      </div>
    </AppShell>
  );
}
