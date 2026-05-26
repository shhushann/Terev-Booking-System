import { Gift, Star, Trophy } from "lucide-react";
import { useState } from "react";
import { AppShell, BottomNav, Header } from "../components/Layout.jsx";
import { PrimaryButton } from "../components/Primitives.jsx";
import { RequestSummaryCard } from "../components/FormComponents.jsx";
import { VenueCard } from "../components/VenueComponents.jsx";
import { estimateRequestTotal } from "../data/recommendations.js";

export function FavoritesScreen({
  venues,
  favorites,
  onFavorite,
  onVenueOpen,
  onQuickRequest,
  onNavigate,
}) {
  const favoriteVenues = venues.filter((venue) => favorites.has(venue.id));

  return (
    <AppShell
      className="utility-screen"
      bottomNav={<BottomNav active="favorites" onNavigate={onNavigate} />}
    >
      <Header title="Favorites" showBack onBack={() => onNavigate("home")} />
      <section className="utility-heading">
        <h1>Saved event spaces</h1>
        <p>Shortlist venues before sending requests to compare availability, menus, and music options.</p>
      </section>
      <div className="venue-list venue-list--discovery">
        {favoriteVenues.length ? (
          favoriteVenues.map((venue) => (
            <VenueCard
              key={venue.id}
              venue={venue}
              isFavorite={favorites.has(venue.id)}
              onFavorite={onFavorite}
              onOpen={onVenueOpen}
              onQuickRequest={onQuickRequest}
            />
          ))
        ) : (
          <EmptyState title="No favorites yet" text="Tap the heart on venues you want to compare." />
        )}
      </div>
    </AppShell>
  );
}

export function BookingsScreen({
  requests,
  venues,
  onHome,
  onNavigate,
  onRequestOpen,
}) {
  const groups = ["Pending", "Confirmed", "Restaurant suggested another time", "Cancelled", "Completed"];
  const [activeTab, setActiveTab] = useState("All");
  const visibleGroups = activeTab === "All" ? groups : groups.filter((status) => status === activeTab);

  return (
    <AppShell
      className="utility-screen"
      bottomNav={<BottomNav active="bookings" onNavigate={onNavigate} />}
    >
      <Header title="Requests" showBack onBack={onHome} />
      <section className="utility-heading">
        <h1>My Requests</h1>
        <p>Track pending, confirmed, changed, cancelled, and completed event requests.</p>
      </section>

      <div className="request-tabs">
        {["All", ...groups].map((tab) => (
          <button
            key={tab}
            type="button"
            className={activeTab === tab ? "is-active" : ""}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="request-group-list">
        {visibleGroups.map((status) => {
          const statusRequests = requests.filter((request) => request.status === status);
          if (!statusRequests.length) return null;

          return (
            <section key={status} className="request-group">
              <h2>{status}</h2>
              <div className="request-card-list">
                {statusRequests.map((request) => {
                  const venue = venues.find((item) => item.id === request.venueId) || venues[0];
                  const estimate = estimateRequestTotal(venue, request);

                  return (
                    <article className="request-card" key={request.id}>
                      <div className="request-card__top">
                        <span className={`status-badge status-badge--${statusClass(status)}`}>
                          {status}
                        </span>
                        <strong>{request.id}</strong>
                      </div>
                      <h3>{venue.displayName || venue.name}</h3>
                      <p>{request.eventType} • {request.date} at {request.time}</p>
                      <div className="request-card__meta">
                        <span>{request.guests} guests</span>
                        <span>֏{(request.estimatedTotal || estimate.total).toLocaleString("en-US")}</span>
                      </div>
                      <button type="button" onClick={() => onRequestOpen(request.id)}>
                        View Details
                      </button>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })}
        {!requests.some((request) => activeTab === "All" || request.status === activeTab) ? (
          <EmptyState title="No requests here" text="Submitted event requests will appear in this status tab." />
        ) : null}
      </div>

      <PrimaryButton tone="green" onClick={onHome} className="utility-action">
        Request Another Venue
      </PrimaryButton>
    </AppShell>
  );
}

export function RequestDetailsScreen({
  request,
  venue,
  onBack,
  onEdit,
  onCancel,
}) {
  const estimate = estimateRequestTotal(venue, request);
  const timeline = buildTimeline(request.status);

  return (
    <AppShell className="utility-screen request-detail-screen">
      <Header title="Request Details" showBack onBack={onBack} />
      <section className="utility-heading">
        <h1>{request.id}</h1>
        <p>{venue.displayName || venue.name}</p>
      </section>

      <div className="request-status-card">
        <span className={`status-badge status-badge--${statusClass(request.status)}`}>
          {request.status}
        </span>
        <h2>{request.eventType}</h2>
        <p>{request.venueMessage}</p>
      </div>

      <RequestSummaryCard venue={venue} request={request} />

      <section className="review-estimate-card">
        <h2>Payment</h2>
        <div>
          <span>Estimated total</span>
          <strong>֏{(request.estimatedTotal || estimate.total).toLocaleString("en-US")}</strong>
        </div>
        <div>
          <span>Deposit</span>
          <strong>֏{(request.depositAmount || estimate.deposit).toLocaleString("en-US")}</strong>
        </div>
      </section>

      <section className="timeline-card">
        <h2>Timeline</h2>
        {timeline.map((item) => (
          <div className={`timeline-row ${item.complete ? "is-complete" : ""}`} key={item.label}>
            <span />
            <div>
              <strong>{item.label}</strong>
              <small>{item.text}</small>
            </div>
          </div>
        ))}
      </section>

      <div className="request-detail-actions">
        {request.status !== "Cancelled" && request.status !== "Completed" ? (
          <button type="button" onClick={onCancel}>Cancel Request</button>
        ) : null}
        {request.status === "Pending" || request.status === "Restaurant suggested another time" ? (
          <button type="button" onClick={onEdit}>Edit Request</button>
        ) : null}
        <button type="button" onClick={() => { window.location.href = "tel:+37477123456"; }}>
          Contact Venue
        </button>
        {request.status === "Confirmed" ? (
          <button type="button" onClick={() => window.alert("Mock deposit payment recorded for demo.")}>
            Pay Deposit
          </button>
        ) : null}
      </div>
    </AppShell>
  );
}

export function ProfileScreen({ loyaltyProfile, favoritesCount, onNavigate, onDashboard }) {
  const progress = Math.min(
    100,
    Math.round((loyaltyProfile.points / loyaltyProfile.nextRewardAt) * 100)
  );

  return (
    <AppShell
      className="utility-screen"
      bottomNav={<BottomNav active="profile" onNavigate={onNavigate} />}
    >
      <Header title="Profile" showBack onBack={() => onNavigate("home")} />
      <section className="profile-card">
        <span className="profile-card__icon">
          <Trophy size={28} />
        </span>
        <h1>{loyaltyProfile.tier}</h1>
        <p>{loyaltyProfile.points.toLocaleString("en-US")} loyalty points</p>
        <div className="loyalty-progress">
          <span style={{ width: `${progress}%` }} />
        </div>
        <small>
          {loyaltyProfile.nextRewardAt - loyaltyProfile.points} points until a free menu tasting
        </small>
      </section>

      <section className="content-section">
        <h2>Benefits</h2>
        <div className="benefit-list">
          {loyaltyProfile.benefits.map((benefit) => (
            <div className="benefit-row" key={benefit}>
              <Gift size={17} />
              <span>{benefit}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="content-section profile-stats">
        <div>
          <strong>{favoritesCount}</strong>
          <span>saved venues</span>
        </div>
        <div>
          <strong>1</strong>
          <span>active request</span>
        </div>
        <div>
          <strong>
            <Star size={17} fill="currentColor" /> 4.8
          </strong>
          <span>avg. venue rating</span>
        </div>
      </section>

      <PrimaryButton tone="green" onClick={onDashboard} className="utility-action">
        Restaurant Dashboard Demo
      </PrimaryButton>
    </AppShell>
  );
}

export function RestaurantDashboardScreen({ requests, venues, onBack, onUpdateStatus }) {
  const incoming = requests.filter((request) => request.status !== "Completed");

  return (
    <AppShell className="utility-screen restaurant-dashboard-screen">
      <Header title="Restaurant" showBack onBack={onBack} />
      <section className="utility-heading">
        <h1>Incoming Requests</h1>
        <p>Mock restaurant/admin side for accepting, rejecting, suggesting another time, or blocking availability.</p>
      </section>

      <div className="request-card-list">
        {incoming.map((request) => {
          const venue = venues.find((item) => item.id === request.venueId) || venues[0];
          return (
            <article className="request-card admin-request-card" key={request.id}>
              <div className="request-card__top">
                <span className={`status-badge status-badge--${statusClass(request.status)}`}>
                  {request.status}
                </span>
                <strong>{request.id}</strong>
              </div>
              <h3>{venue.displayName || venue.name}</h3>
              <p>{request.eventType} • {request.guests} guests • {request.date} at {request.time}</p>
              <div className="admin-actions">
                <button
                  type="button"
                  onClick={() =>
                    onUpdateStatus(request.id, "Confirmed", "Venue confirmed the requested time. Deposit can be paid now.")
                  }
                >
                  Accept
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateStatus(request.id, "Cancelled", "Venue rejected this request because the selected space is unavailable.")
                  }
                >
                  Reject
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateStatus(request.id, "Restaurant suggested another time", "Venue suggests June 7, 2025 at 7:00 PM.")
                  }
                >
                  Suggest Time
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateStatus(request.id, "Restaurant suggested another time", "Selected slot was marked blocked by the restaurant.")
                  }
                >
                  Block Slot
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </AppShell>
  );
}

function EmptyState({ title, text }) {
  return (
    <section className="empty-state">
      <h2>{title}</h2>
      <p>{text}</p>
    </section>
  );
}

function statusClass(status) {
  return normalizeStatus(status);
}

function normalizeStatus(status) {
  return String(status).toLowerCase().replaceAll(" ", "-");
}

function buildTimeline(status) {
  return [
    {
      label: "Request sent",
      text: "Terev received the event request.",
      complete: true,
    },
    {
      label: "Venue reviewing",
      text: "The venue checks availability, package fit, and staffing.",
      complete: ["Pending", "Confirmed", "Restaurant suggested another time", "Completed"].includes(status),
    },
    {
      label: "Venue decision",
      text: status === "Confirmed" ? "Venue confirmed the request." : status === "Restaurant suggested another time" ? "Venue suggested another time." : "Waiting for venue decision.",
      complete: ["Confirmed", "Restaurant suggested another time", "Completed"].includes(status),
    },
    {
      label: "Deposit paid",
      text: "Mock payment enabled after confirmation.",
      complete: status === "Completed",
    },
  ];
}
