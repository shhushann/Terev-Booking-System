import { useEffect, useState } from "react";
import { AppShell } from "../components/Layout.jsx";
import { PrimaryButton } from "../components/Primitives.jsx";
import {
  AmenityIcon,
  AvailabilityCalendar,
  AvailabilityBadge,
  DetailsInfoRow,
  EventSpaceCard,
  GalleryModal,
  LocationLine,
  MatchExplanation,
  MenuPackageCard,
  MusicOptionCard,
  RatingLine,
  ReviewCard,
  VenueDetailHero,
  VenueGallery,
  VenueRealityNotes,
} from "../components/VenueComponents.jsx";
import { estimateRequestTotal, getSelectedEventGuide } from "../data/recommendations.js";
import { getVenueImageStyle } from "../data/venueImages.js";

export default function VenueDetailsScreen({
  venue,
  amenities,
  favorites,
  selectedEventType,
  filters,
  allVenues = [],
  onBack,
  onFavorite,
  onRequest,
  onVenueOpen,
  onAddReview,
}) {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [shareNote, setShareNote] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [selectedSpaceId, setSelectedSpaceId] = useState(venue.spaces[0]?.id);
  const orderedPackages = [
    ...venue.packages.filter((item) => item.eventType === selectedEventType),
    ...venue.packages.filter((item) => item.eventType !== selectedEventType),
  ];
  const guide = getSelectedEventGuide(selectedEventType);
  const [selectedMenuId, setSelectedMenuId] = useState(orderedPackages[0]?.id);
  const [selectedMusicId, setSelectedMusicId] = useState(
    venue.musicOptions.find((option) => option.available)?.id
  );
  const venueAmenities = amenities.filter((amenity) =>
    venue.amenities.includes(amenity.id)
  );

  useEffect(() => {
    setSelectedSpaceId(venue.spaces[0]?.id);
    const firstPackage =
      venue.packages.find((item) => item.eventType === selectedEventType) ||
      venue.packages[0];
    setSelectedMenuId(firstPackage?.id);
    setSelectedMusicId(venue.musicOptions.find((option) => option.available)?.id);
  }, [selectedEventType, venue.id]);

  const similarVenues = allVenues
    .filter(
      (item) =>
        item.id !== venue.id &&
        (!selectedEventType || item.eventTypes.includes(selectedEventType))
    )
    .slice(0, 2);
  const selectedPackage =
    venue.packages.find((item) => item.id === selectedMenuId) || orderedPackages[0];
  const bookingEstimate = estimateRequestTotal(venue, {
    packageId: selectedPackage?.id,
    guests: filters?.guests || 60,
  });

  const submitReview = (event) => {
    event.preventDefault();

    if (!reviewText.trim()) return;

    onAddReview(venue.id, {
      author: "You",
      rating: reviewRating,
      eventType: "Recent Event",
      text: reviewText.trim(),
    });
    setReviewText("");
    setReviewRating(5);
  };

  return (
    <AppShell className="venue-details-screen" padded={false}>
      <VenueDetailHero
        venue={venue}
        onBack={onBack}
        onFavorite={onFavorite}
        onOpenGallery={() => setGalleryOpen(true)}
        onShare={() => {
          setShareNote("Venue link ready to share");
          window.setTimeout(() => setShareNote(""), 1800);
        }}
        isFavorite={favorites.has(venue.id)}
      />

      <div className="details-page-grid">
      <section className="details-panel">
        <div className="details-title-row">
          <div>
            <h1>{venue.displayName || venue.name}</h1>
            <LocationLine>{venue.location}</LocationLine>
            <RatingLine rating={venue.rating} reviewsCount={venue.reviewsCount} />
          </div>
          <AvailabilityBadge availability={venue.availabilityForSelectedSlot || venue.availability} />
        </div>

        {shareNote ? <p className="share-toast">{shareNote}</p> : null}

        <MatchExplanation venue={venue} />

        <p className="venue-description">{venue.description}</p>
        <div className="venue-tag-row">
          {venue.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <VenueGallery venue={venue} onOpenGallery={() => setGalleryOpen(true)} />

        <DetailsInfoRow venue={venue} />

        <VenueRealityNotes venue={venue} />

        <section className="event-context-card">
          <h2>{guide.fitLabel}</h2>
          <p>{guide.helper}</p>
          <div className="venue-tag-row">
            {guide.requiredAmenities.map((amenity) => (
              <span key={amenity}>{amenity.replace("-", " ")}</span>
            ))}
          </div>
        </section>

        <section className="content-section">
          <h2>Event Spaces</h2>
          <div className="event-space-list">
            {venue.spaces.map((space) => (
              <EventSpaceCard
                key={space.id}
                space={space}
                venue={venue}
                active={selectedSpaceId === space.id}
                onOpen={() => setSelectedSpaceId(space.id)}
              />
            ))}
          </div>
        </section>

        <section className="content-section">
          <h2>{guide.requestLabel} Packages</h2>
          <div className="menu-package-list">
            {orderedPackages.map((menuPackage) => (
              <MenuPackageCard
                key={menuPackage.id}
                menuPackage={menuPackage}
                active={selectedMenuId === menuPackage.id}
                onSelect={() => setSelectedMenuId(menuPackage.id)}
              />
            ))}
          </div>
        </section>

        <section className="content-section">
          <h2>Music & Entertainment</h2>
          <div className="music-option-list">
            {venue.musicOptions.map((option) => (
              <MusicOptionCard
                key={option.id}
                option={option}
                active={selectedMusicId === option.id}
                onSelect={() => setSelectedMusicId(option.id)}
              />
            ))}
          </div>
        </section>

        <section className="content-section">
          <h2>Amenities</h2>
          <div className="amenities-grid">
            {venueAmenities.map((amenity) => (
              <AmenityIcon key={amenity.id} amenity={amenity} />
            ))}
          </div>
        </section>

        <section className="content-section">
          <h2>Availability Calendar</h2>
          <AvailabilityCalendar venue={venue} />
        </section>

        <section className="content-section">
          <h2>Policies</h2>
          <div className="policy-list">
            {[
              ["Deposit", venue.policies.depositPolicy],
              ["Cancellation", venue.policies.cancellationPolicy],
              ["Cake", venue.policies.cakePolicy],
              ["Decorations", venue.policies.decorationPolicy],
              ["Service charge", `${venue.policies.serviceChargePercent}%`],
              ["Minimum spend", `֏${venue.policies.minimumSpend.toLocaleString("en-US")}`],
              ["Closing time", venue.policies.closingTime],
            ].map(([label, value]) => (
              <div key={label}>
                <strong>{label}</strong>
                <span>{value}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="content-section location-card">
          <h2>Location</h2>
          <p>{venue.address}</p>
          <span>{venue.latitude.toFixed(4)}, {venue.longitude.toFixed(4)}</span>
          <button type="button">View location</button>
        </section>

        {similarVenues.length ? (
          <section className="content-section">
            <h2>Similar Venues</h2>
            <div className="similar-venue-list">
              {similarVenues.map((item) => (
                <button key={item.id} type="button" onClick={() => onVenueOpen(item.id)}>
                  <span
                    className={`similar-venue-list__image venue-photo venue-photo--${item.image}`}
                    style={getVenueImageStyle(item.image, item)}
                  />
                  <span>
                    <strong>{item.displayName || item.name}</strong>
                    <small>{item.matchScore}% match • {item.district}</small>
                  </span>
                </button>
              ))}
            </div>
          </section>
        ) : null}

        <section className="content-section">
          <h2>Reviews</h2>
          <div className="review-list">
            {venue.reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
          <form className="review-form" onSubmit={submitReview}>
            <div className="review-form__top">
              <strong>Leave a review</strong>
              <select
                value={reviewRating}
                onChange={(event) => setReviewRating(Number(event.target.value))}
              >
                {[5, 4, 3, 2, 1].map((rating) => (
                  <option key={rating} value={rating}>
                    {rating} stars
                  </option>
                ))}
              </select>
            </div>
            <textarea
              value={reviewText}
              onChange={(event) => setReviewText(event.target.value)}
              placeholder="Share how the event experience was..."
            />
            <button type="submit">Post Review</button>
          </form>
        </section>

      </section>

      <aside className="booking-summary-card">
        <span className="eyebrow">Booking summary</span>
        <h2>{guide.requestLabel}</h2>
        <div className="booking-summary-card__rows">
          <div>
            <span>Date</span>
            <strong>{filters?.date || "May 25, 2025"}</strong>
          </div>
          <div>
            <span>Time</span>
            <strong>{filters?.time || "7:00 PM"}</strong>
          </div>
          <div>
            <span>Guests</span>
            <strong>{filters?.guests || 60}</strong>
          </div>
          <div>
            <span>Package</span>
            <strong>{selectedPackage?.name}</strong>
          </div>
          <div>
            <span>Estimated total</span>
            <strong>֏{bookingEstimate.total.toLocaleString("en-US")}</strong>
          </div>
        </div>
        <PrimaryButton tone="green" onClick={() => onRequest(selectedMenuId)}>
          Request this venue
        </PrimaryButton>
      </aside>
      </div>

      <div className="sticky-action">
        <PrimaryButton tone="green" onClick={() => onRequest(selectedMenuId)}>
          {venue.availability.status === "packed"
            ? "Request Availability"
            : "Request an Event"}
        </PrimaryButton>
      </div>

      {galleryOpen ? (
        <GalleryModal venue={venue} onClose={() => setGalleryOpen(false)} />
      ) : null}
    </AppShell>
  );
}
