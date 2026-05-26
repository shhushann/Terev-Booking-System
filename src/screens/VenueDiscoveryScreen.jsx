import { AppShell, Header } from "../components/Layout.jsx";
import { FilterChip, FilterButton, SearchBar } from "../components/Primitives.jsx";
import { VenueCard } from "../components/VenueComponents.jsx";
import { defaultFilters, getSelectedEventGuide } from "../data/recommendations.js";

const dates = ["May 25, 2025", "May 26, 2025", "May 28, 2025", "May 31, 2025", "June 7, 2025"];
const times = ["6:00 PM", "7:00 PM", "8:00 PM"];
const districts = ["All", "Kentron", "Arabkir", "Yerevan", "Kentron / Arabkir"];
const budgets = ["Any", "Under ֏10,000", "֏10,000 – 15,000", "֏15,000 – 20,000", "֏20,000 – 30,000", "֏30,000+"];
const styles = ["Any", "Private Room", "Rooftop", "Conference", "Restaurant Hall", "Large Event Hall", "Group Dining"];
const privacyLevels = ["Any", "Private", "Semi-private", "Shared"];
const indoorOutdoorOptions = ["Any", "Indoor", "Outdoor"];
const availabilityOptions = ["Any", "available", "requested", "booked", "blocked"];
const sortOptions = ["Best match", "Highest rated", "Lowest price", "Highest capacity", "Available first"];

const featuredAmenities = [
  "projector",
  "audio",
  "music",
  "dj",
  "private-room",
  "family-friendly",
  "terrace",
  "city-view",
  "dance",
  "cake",
];

export default function VenueDiscoveryScreen({
  venues,
  allVenues,
  eventTypes,
  amenities,
  filters,
  setFilters,
  favorites,
  onBack,
  onFavorite,
  onVenueOpen,
  onQuickRequest,
}) {
  const guide = getSelectedEventGuide(filters.eventType);
  const updateFilter = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };
  const clearFilters = () => setFilters(defaultFilters);
  const selectedEventType = eventTypes.find((item) => item.id === filters.eventType);

  const toggleAmenity = (amenityId) => {
    setFilters((current) => {
      const hasAmenity = current.amenities.includes(amenityId);
      return {
        ...current,
        amenities: hasAmenity
          ? current.amenities.filter((item) => item !== amenityId)
          : [...current.amenities, amenityId],
      };
    });
  };

  return (
    <AppShell className="venue-discovery-screen">
      <Header
        title="Venues"
        showBack
        onBack={onBack}
        rightAction={
          <FilterButton compact onClick={() => updateFilter("availability", "available")} />
        }
      />

      <div className="discovery-page">
        <aside className="filter-sidebar">
          <div className="filter-sidebar__header">
            <h2>Filters</h2>
            <button type="button" onClick={clearFilters}>Clear all</button>
          </div>

          <section className="filter-panel">
            <CompactField label="Event type">
              <select value={filters.eventType} onChange={(event) => updateFilter("eventType", event.target.value)}>
                <option value="">Any event</option>
                {eventTypes.map((eventType) => (
                  <option key={eventType.id} value={eventType.id}>{eventType.label}</option>
                ))}
              </select>
            </CompactField>

            <div className="two-column-fields">
              <CompactField label="Date">
                <select value={filters.date} onChange={(event) => updateFilter("date", event.target.value)}>
                  {dates.map((date) => <option key={date}>{date}</option>)}
                </select>
              </CompactField>
              <CompactField label="Time">
                <select value={filters.time} onChange={(event) => updateFilter("time", event.target.value)}>
                  {times.map((time) => <option key={time}>{time}</option>)}
                </select>
              </CompactField>
            </div>

            <div className="filter-grid">
              <CompactField label="Guests">
                <input
                  type="number"
                  min="1"
                  value={filters.guests}
                  onChange={(event) => updateFilter("guests", Number(event.target.value))}
                />
              </CompactField>
              <CompactField label="District">
                <select value={filters.district} onChange={(event) => updateFilter("district", event.target.value)}>
                  {districts.map((district) => <option key={district}>{district}</option>)}
                </select>
              </CompactField>
              <CompactField label="Budget">
                <select value={filters.budget} onChange={(event) => updateFilter("budget", event.target.value)}>
                  {budgets.map((budget) => <option key={budget}>{budget}</option>)}
                </select>
              </CompactField>
              <CompactField label="Style">
                <select value={filters.style} onChange={(event) => updateFilter("style", event.target.value)}>
                  {styles.map((style) => <option key={style}>{style}</option>)}
                </select>
              </CompactField>
              <CompactField label="Privacy">
                <select value={filters.privacy} onChange={(event) => updateFilter("privacy", event.target.value)}>
                  {privacyLevels.map((privacy) => <option key={privacy}>{privacy}</option>)}
                </select>
              </CompactField>
              <CompactField label="Indoor / Outdoor">
                <select value={filters.indoorOutdoor} onChange={(event) => updateFilter("indoorOutdoor", event.target.value)}>
                  {indoorOutdoorOptions.map((option) => <option key={option}>{option}</option>)}
                </select>
              </CompactField>
              <CompactField label="Rating">
                <select value={filters.rating} onChange={(event) => updateFilter("rating", event.target.value)}>
                  {["Any", "4.5", "4.7", "4.8"].map((rating) => <option key={rating}>{rating}</option>)}
                </select>
              </CompactField>
              <CompactField label="Availability">
                <select value={filters.availability} onChange={(event) => updateFilter("availability", event.target.value)}>
                  {availabilityOptions.map((option) => <option key={option} value={option}>{option === "Any" ? "Any" : option}</option>)}
                </select>
              </CompactField>
            </div>

            <div className="amenity-filter-row">
              {featuredAmenities.map((amenityId) => {
                const amenity = amenities.find((item) => item.id === amenityId);
                if (!amenity) return null;
                return (
                  <FilterChip
                    key={amenityId}
                    label={amenity.label}
                    active={filters.amenities.includes(amenityId)}
                    onClick={() => toggleAmenity(amenityId)}
                  />
                );
              })}
            </div>
          </section>
        </aside>

        <main className="discovery-main">
          <section className="discovery-heading">
            <p>{selectedEventType ? selectedEventType.label : "Event venues"}</p>
            <div className="discovery-heading__row">
              <div>
                <h1>{guide.title}</h1>
                <span>{guide.helper}</span>
              </div>
              <CompactField label="Sort">
                <select value={filters.sort} onChange={(event) => updateFilter("sort", event.target.value)}>
                  {sortOptions.map((sort) => <option key={sort}>{sort}</option>)}
                </select>
              </CompactField>
            </div>
          </section>

          <SearchBar
            placeholder="Search venue, projector, birthday, Kentron..."
            value={filters.search}
            onChange={(value) => updateFilter("search", value)}
          />

          <div className="filter-chip-row filter-chip-row--active">
            {filters.eventType ? <FilterChip label={selectedEventType?.shortLabel || "Event"} active onClick={() => updateFilter("eventType", "")} /> : null}
            {filters.district !== "All" ? <FilterChip label={filters.district} active onClick={() => updateFilter("district", "All")} /> : null}
            {filters.budget !== "Any" ? <FilterChip label={filters.budget} active onClick={() => updateFilter("budget", "Any")} /> : null}
            {filters.amenities.map((amenityId) => {
              const amenity = amenities.find((item) => item.id === amenityId);
              return <FilterChip key={amenityId} label={amenity?.label || amenityId} active onClick={() => toggleAmenity(amenityId)} />;
            })}
          </div>

          <div className="discovery-count">
            <strong>{venues.length}</strong>
            <span>venues ranked from {allVenues.length} event-ready places</span>
          </div>

          {venues.length ? (
            <div className="venue-list venue-list--discovery">
              {venues.map((venue) => (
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
          ) : (
            <section className="empty-state empty-state--large">
              <h2>No venues match your exact filters.</h2>
              <p>Try a wider budget, fewer guests, or remove strict amenity filters.</p>
              <div className="empty-state__actions">
                <button type="button" onClick={() => updateFilter("budget", "֏20,000 – 30,000")}>Increase budget</button>
                <button type="button" onClick={() => updateFilter("guests", 40)}>Remove guest count filter</button>
                <button type="button" onClick={clearFilters}>Clear all filters</button>
                <button type="button" onClick={() => setFilters((current) => ({ ...current, availability: "Any", amenities: [] }))}>Show similar venues</button>
              </div>
            </section>
          )}
        </main>
      </div>
    </AppShell>
  );
}

function CompactField({ label, children }) {
  return (
    <label className="compact-field">
      <span>{label}</span>
      {children}
    </label>
  );
}
