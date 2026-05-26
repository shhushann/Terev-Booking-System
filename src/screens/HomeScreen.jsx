import {
  Building2,
  Calendar,
  CheckCircle2,
  MapPin,
  PhoneOff,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { BottomNav, Header } from "../components/Layout.jsx";
import { EventTypeCard, VenueCard } from "../components/VenueComponents.jsx";
import { AppShell } from "../components/Layout.jsx";
import { getVenueImageStyle } from "../data/venueImages.js";

const eventTypeCopy = {
  corporate: {
    description: "Private spaces with projectors, group menus, and reliable seating.",
    capacity: "20–180 guests",
    cta: "Explore corporate venues",
  },
  birthdays: {
    description: "Warm venues with music, cakes, decorations, and celebration packages.",
    capacity: "15–120 guests",
    cta: "Explore birthday venues",
  },
  celebrations: {
    description: "Festive rooms, terraces, dance floors, and banquet-style spaces.",
    capacity: "30–500 guests",
    cta: "Explore celebration venues",
  },
  private: {
    description: "Quiet private rooms and intimate dining spaces.",
    capacity: "8–60 guests",
    cta: "Explore private spaces",
  },
  family: {
    description: "Comfortable Armenian restaurants for warm family gatherings.",
    capacity: "10–120 guests",
    cta: "Explore family venues",
  },
  rooftop: {
    description: "City-view terraces and evening lounge spaces.",
    capacity: "12–80 guests",
    cta: "Explore rooftops",
  },
};

const districts = ["All", "Kentron", "Arabkir", "Yerevan", "Kentron / Arabkir"];
const budgets = ["Any", "Under ֏10,000", "֏10,000 – 15,000", "֏15,000 – 20,000", "֏20,000 – 30,000", "֏30,000+"];

export default function HomeScreen({
  venues,
  eventTypes,
  favorites,
  selectedEventType,
  filters,
  setFilters,
  onFavorite,
  onVenueOpen,
  onQuickRequest,
  onNavigate,
  onEventTypeSelect,
  onExplore,
  onRequestEvent,
}) {
  const updateFilter = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };
  const dargett = venues.find((venue) => venue.id === "dargett") || venues[0];
  const sky = venues.find((venue) => venue.id === "forty-four") || venues[1];
  const kamar = venues.find((venue) => venue.id === "kamar") || venues[2];

  return (
    <AppShell
      className="home-screen"
      bottomNav={<BottomNav active="home" onNavigate={onNavigate} />}
    >
      <Header
        brand
        onMenu={() => onNavigate("profile")}
        onNotifications={() => onNavigate("bookings")}
      />

      <section className="home-hero">
        <div className="home-hero__copy">
          <span className="eyebrow">Reservations • Yerevan</span>
          <h1>Find the perfect space for your event in Yerevan</h1>
          <p>
            Compare venues, private rooms, rooftops, packages, and availability
            without endless phone calls.
          </p>

          <div className="home-hero__actions">
            <button type="button" className="button button--burgundy" onClick={onExplore}>
              Explore Venues
            </button>
            <button type="button" className="button button--outline" onClick={onRequestEvent}>
              Request an Event
            </button>
          </div>

          <form
            className="hero-search-card"
            onSubmit={(event) => {
              event.preventDefault();
              onExplore();
            }}
          >
            <label>
              <span>Event type</span>
              <select
                value={filters.eventType}
                onChange={(event) => updateFilter("eventType", event.target.value)}
              >
                <option value="">Any event</option>
                {eventTypes.map((eventType) => (
                  <option key={eventType.id} value={eventType.id}>
                    {eventType.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span>Date</span>
              <input
                value={filters.date}
                onChange={(event) => updateFilter("date", event.target.value)}
              />
            </label>
            <label>
              <span>Guests</span>
              <input
                type="number"
                min="1"
                value={filters.guests}
                onChange={(event) => updateFilter("guests", Number(event.target.value))}
              />
            </label>
            <label>
              <span>District</span>
              <select
                value={filters.district}
                onChange={(event) => updateFilter("district", event.target.value)}
              >
                {districts.map((district) => (
                  <option key={district}>{district}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Budget</span>
              <select
                value={filters.budget}
                onChange={(event) => updateFilter("budget", event.target.value)}
              >
                {budgets.map((budget) => (
                  <option key={budget}>{budget}</option>
                ))}
              </select>
            </label>
            <button type="submit">
              <Search size={18} />
              Search
            </button>
          </form>
        </div>

        <div className="home-hero__visual">
          <div
            className="hero-venue-card venue-photo venue-photo--dargett"
            style={getVenueImageStyle("dargett", dargett)}
          >
            <span>Featured venue</span>
            <h2>Dargett Craft Beer & Kitchen</h2>
            <p>40–120 guests • Corporate and celebrations</p>
          </div>
          <div className="hero-stat-card">
            <strong>{venues.length}+</strong>
            <span>event-ready venues ranked by fit</span>
          </div>
          <div
            className="hero-mini-card venue-photo venue-photo--sky-lounge"
            style={getVenueImageStyle("sky-lounge", sky)}
          />
          <div
            className="hero-mini-card venue-photo venue-photo--kamar"
            style={getVenueImageStyle("kamar", kamar)}
          />
        </div>
      </section>

      <section className="content-section content-section--wide">
        <div className="section-title-row section-title-row--large">
          <div>
            <span className="eyebrow">Start with the occasion</span>
            <h2>Choose your event type</h2>
          </div>
          <button type="button" onClick={onExplore}>
            See all venues
          </button>
        </div>
        <div className="event-type-grid event-type-grid--large">
          {eventTypes.map((eventType) => (
            <EventTypeCard
              key={eventType.id}
              eventType={eventType}
              active={selectedEventType === eventType.id}
              description={eventTypeCopy[eventType.id]?.description}
              capacity={eventTypeCopy[eventType.id]?.capacity}
              cta={eventTypeCopy[eventType.id]?.cta}
              onClick={() => onEventTypeSelect(eventType.id)}
            />
          ))}
        </div>
      </section>

      <section className="content-section content-section--wide">
        <div className="section-title-row section-title-row--large">
          <div>
            <span className="eyebrow">Recommended</span>
            <h2>Best matches for your current search</h2>
          </div>
          <button type="button" onClick={onExplore}>
            View discovery
          </button>
        </div>
        <p className="section-caption">
          Ranked by guest count, budget, availability, event fit, venue packages,
          and rating.
        </p>
        <div className="venue-list venue-list--home">
          {venues.slice(0, 6).map((venue) => (
            <VenueCard
              key={venue.id}
              venue={venue}
              isFavorite={favorites.has(venue.id)}
              onFavorite={onFavorite}
              onOpen={onVenueOpen}
              onQuickRequest={onQuickRequest}
            />
          ))}
        </div>
      </section>

      <section className="info-section" id="how-it-works">
        <div className="section-title-row section-title-row--large">
          <div>
            <span className="eyebrow">Simple flow</span>
            <h2>How Terev works</h2>
          </div>
        </div>
        <div className="info-card-grid">
          {[
            [Sparkles, "Choose your event type", "Tell Terev what kind of gathering you are planning."],
            [Building2, "Compare venues and packages", "Review spaces, menus, prices, capacity, and availability."],
            [CheckCircle2, "Send one structured request", "Share details once instead of calling every venue manually."],
            [Calendar, "Get venue confirmation", "Track replies, suggested times, and deposits in My Requests."],
          ].map(([Icon, title, text]) => (
            <article className="info-card" key={title}>
              <span><Icon size={24} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="info-section">
        <div className="section-title-row section-title-row--large">
          <div>
            <span className="eyebrow">Explore Yerevan</span>
            <h2>Popular districts</h2>
          </div>
        </div>
        <div className="district-grid">
          {["Kentron", "Arabkir", "Saryan", "Opera area"].map((district) => (
            <button
              type="button"
              key={district}
              onClick={() => {
                updateFilter("district", district === "Saryan" || district === "Opera area" ? "Kentron" : district);
                onExplore();
              }}
            >
              <MapPin size={18} />
              {district}
            </button>
          ))}
        </div>
      </section>

      <section className="info-section">
        <div className="section-title-row section-title-row--large">
          <div>
            <span className="eyebrow">Why Terev</span>
            <h2>Built for event reservations</h2>
          </div>
        </div>
        <div className="info-card-grid info-card-grid--benefits">
          {[
            [PhoneOff, "No endless phone calls", "One structured request gives venues the details they need."],
            [Users, "Event spaces, not just tables", "Compare rooms, rooftops, halls, capacities, and privacy."],
            [ShieldCheck, "Clear packages", "See guest ranges, starting prices, deposits, and policies upfront."],
          ].map(([Icon, title, text]) => (
            <article className="info-card" key={title}>
              <span><Icon size={24} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
