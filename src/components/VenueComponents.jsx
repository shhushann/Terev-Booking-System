import {
  Accessibility,
  BadgeCheck,
  Briefcase,
  Building2,
  Cake,
  Camera,
  Car,
  ChevronRight,
  Disc3,
  DollarSign,
  DoorOpen,
  Gift,
  Heart,
  Home as HomeIcon,
  Image,
  Map,
  MapPin,
  Mic2,
  Monitor,
  Music,
  Share2,
  Sparkles,
  Star,
  Sun,
  UtensilsCrossed,
  Users,
  Volume2,
  Wifi,
  Wine,
  X,
} from "lucide-react";
import {
  getVenueGalleryUrls,
  getVenueImageStyle,
  getVenueImageUrlStyle,
} from "../data/venueImages.js";

const eventIcons = {
  briefcase: Briefcase,
  cake: Cake,
  gift: Gift,
  users: Users,
  home: HomeIcon,
  building: Building2,
};

const amenityIcons = {
  audio: Volume2,
  projector: Monitor,
  music: Mic2,
  "music-2": Disc3,
  dj: Disc3,
  parking: Car,
  car: Car,
  valet: Car,
  wifi: Wifi,
  door: DoorOpen,
  "private-room": DoorOpen,
  sun: Sun,
  terrace: Sun,
  heart: Heart,
  "family-friendly": Heart,
  map: Map,
  "city-view": Map,
  wine: Wine,
  bar: Wine,
  dance: Music,
  accessibility: Accessibility,
  wheelchair: Accessibility,
  menu: UtensilsCrossed,
  "menu-tasting": UtensilsCrossed,
  camera: Camera,
  "photo-zone": Camera,
  cake: Cake,
  decor: Gift,
};

export function EventTypeCard({
  eventType,
  active = false,
  onClick,
  description,
  capacity,
  cta,
}) {
  const Icon = eventIcons[eventType.icon] || Gift;

  return (
    <button
      type="button"
      className={`event-type-card ${active ? "is-active" : ""}`}
      onClick={onClick}
    >
      <span className="event-type-card__icon">
        <Icon size={23} />
      </span>
      <span className="event-type-card__title">{eventType.label}</span>
      {description ? <small>{description}</small> : null}
      {capacity ? <em>{capacity}</em> : null}
      {cta ? <strong>{cta}</strong> : null}
    </button>
  );
}

export function AvailabilityBadge({ availability, compact = false }) {
  return (
    <span
      className={`availability-badge availability-badge--${availability.status} ${
        compact ? "availability-badge--compact" : ""
      }`}
    >
      {availability.label}
    </span>
  );
}

export function VenueCard({
  venue,
  onOpen,
  onQuickRequest,
  onFavorite,
  isFavorite = false,
  variant = "overlay",
}) {
  const title = venue.displayName || venue.name;

  return (
    <article
      className={`venue-card venue-card--${variant}`}
      role="button"
      tabIndex={0}
      onClick={() => onOpen?.(venue.id)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen?.(venue.id);
        }
      }}
    >
      <div
        className={`venue-photo venue-photo--${venue.image}`}
        style={getVenueImageStyle(venue.image, venue)}
      >
        <button
          type="button"
          className={`favorite-button ${isFavorite ? "is-active" : ""}`}
          onClick={(event) => {
            event.stopPropagation();
            onFavorite?.(venue.id);
          }}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        >
          <Heart size={22} fill={isFavorite ? "currentColor" : "none"} />
        </button>
        <div className="venue-card__topline">
          <AvailabilityBadge
            availability={venue.availabilityForSelectedSlot || venue.availability}
            compact
          />
          {venue.matchScore ? (
            <span className="match-badge">{venue.matchScore}% match</span>
          ) : null}
        </div>
        <div className="venue-card__shade" />
        <div className="venue-card__content">
          <h3>{title}</h3>
          <div className="venue-card__meta">
            <span>{venue.district}</span>
            <span>
              {venue.minGuests} – {venue.maxGuests} guests
            </span>
          </div>
          <div className="venue-card__tags">
            {venue.matchLabel ? <span>{venue.matchLabel}</span> : null}
            {venue.tags?.slice(0, 2).map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <div className="venue-card__footer">
            <span>From ֏{venue.priceFrom.toLocaleString("en-US")} / person</span>
            <span className="rating">
              <Star size={16} fill="currentColor" />
              {venue.rating} ({venue.reviewsCount})
            </span>
          </div>
          <div className="venue-card__amenities">
            {venue.amenities?.slice(0, 4).map((amenityId) => {
              const Icon = amenityIcons[amenityId] || BadgeCheck;
              return (
                <span key={amenityId}>
                  <Icon size={13} />
                </span>
              );
            })}
          </div>
          {venue.matchReason ? (
            <p className="venue-card__reason">{venue.matchReason}</p>
          ) : null}
          {venue.warnings?.length ? (
            <p className="venue-card__warning">{venue.warnings[0]}</p>
          ) : null}
          <div className="venue-card__actions">
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onOpen?.(venue.id);
              }}
            >
              View Details
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                onQuickRequest?.(venue.id);
              }}
            >
              Quick Request
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function VenueDetailHero({
  venue,
  onBack,
  onShare,
  onFavorite,
  onOpenGallery,
  isFavorite = false,
}) {
  const galleryCount = getVenueGalleryUrls(venue, 12).length || venue.gallery?.length || 1;

  return (
    <section
      className={`venue-detail-hero venue-photo venue-photo--${venue.image}`}
      style={getVenueImageStyle(venue.image, venue)}
    >
      <div className="venue-detail-hero__actions">
        <button
          type="button"
          className="floating-icon"
          onClick={onBack}
          aria-label="Go back"
        >
          ‹
        </button>
        <div className="venue-detail-hero__right">
          <button
            type="button"
            className="floating-icon"
            onClick={onShare}
            aria-label="Share venue"
          >
            <Share2 size={19} />
          </button>
          <button
            type="button"
            className={`floating-icon ${isFavorite ? "is-active" : ""}`}
            onClick={() => onFavorite?.(venue.id)}
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            <Heart size={21} fill={isFavorite ? "currentColor" : "none"} />
          </button>
        </div>
      </div>
      <button type="button" className="image-counter" onClick={onOpenGallery}>
        <Image size={14} /> 1 / {galleryCount}
      </button>
    </section>
  );
}

export function VenueGallery({ venue, onOpenGallery }) {
  const galleryUrls = getVenueGalleryUrls(venue, 4);

  return (
    <div className="venue-gallery-strip">
      {galleryUrls.map((imageUrl, index) => (
        <button
          type="button"
          key={`${imageUrl}-${index}`}
          className="venue-gallery-thumb venue-photo"
          style={getVenueImageUrlStyle(imageUrl)}
          onClick={onOpenGallery}
          aria-label={`Open ${venue.displayName || venue.name} photo ${index + 1}`}
        >
          {index === 3 ? <span>View photos</span> : null}
        </button>
      ))}
    </div>
  );
}

export function GalleryModal({ venue, onClose }) {
  const galleryUrls = getVenueGalleryUrls(venue, 12);

  return (
    <div className="gallery-modal" role="dialog" aria-modal="true">
      <div className="gallery-modal__panel">
        <div className="gallery-modal__header">
          <div>
            <h2>{venue.displayName || venue.name}</h2>
            <p>{galleryUrls.length} venue photos</p>
          </div>
          <button type="button" className="icon-button" onClick={onClose}>
            <X size={20} />
          </button>
        </div>
        <div className="gallery-modal__grid">
          {galleryUrls.map((imageUrl, index) => (
            <div
              key={`${imageUrl}-${index}`}
              className="gallery-modal__photo venue-photo"
              style={getVenueImageUrlStyle(imageUrl)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function EventSpaceCard({ space, venue, onOpen, active = false }) {
  return (
    <button
      type="button"
      className={`event-space-card ${active ? "is-active" : ""}`}
      onClick={onOpen}
    >
      <span
        className={`event-space-card__image venue-photo venue-photo--${space.image}`}
        style={getVenueImageStyle(space.image, venue)}
      />
      <span className="event-space-card__body">
        <strong>{space.name}</strong>
        <span>
          {space.minGuests} – {space.maxGuests} guests
        </span>
        <span>Min. spend ֏{space.minSpend.toLocaleString("en-US")}</span>
      </span>
      <ChevronRight size={20} />
    </button>
  );
}

export function AmenityIcon({ amenity }) {
  const Icon = amenityIcons[amenity.icon] || amenityIcons[amenity.id] || Gift;

  return (
    <div className="amenity-icon">
      <span>
        <Icon size={21} />
      </span>
      <small>{amenity.label}</small>
    </div>
  );
}

export function MenuPackageCard({ menuPackage, active = false, onSelect }) {
  const price = menuPackage.pricePerPerson || menuPackage.price;
  const packageItems = menuPackage.includes || menuPackage.items || [];

  return (
    <button
      type="button"
      className={`menu-package-card ${active ? "is-active" : ""}`}
      onClick={onSelect}
    >
      <span className="menu-package-card__icon">
        <UtensilsCrossed size={20} />
      </span>
      <div className="menu-package-card__body">
        <strong>{menuPackage.name}</strong>
        <small>
          ֏{price.toLocaleString("en-US")} / person
          {menuPackage.minGuests ? ` • ${menuPackage.minGuests}–${menuPackage.maxGuests} guests` : ""}
        </small>
        <span>{packageItems.join(" • ")}</span>
        {menuPackage.description ? <em>{menuPackage.description}</em> : null}
        <PackageMenuPreview menuPackage={menuPackage} compact />
      </div>
    </button>
  );
}

export function PackageMenuPreview({ menuPackage, compact = false }) {
  if (!menuPackage?.sampleMenu?.sections?.length) return null;

  const sections = compact
    ? menuPackage.sampleMenu.sections.slice(0, 4)
    : menuPackage.sampleMenu.sections;

  return (
    <div className={`package-menu-preview ${compact ? "package-menu-preview--compact" : ""}`}>
      <div className="package-menu-preview__header">
        <strong>Approximate menu</strong>
        {menuPackage.sampleMenu.note ? <small>{menuPackage.sampleMenu.note}</small> : null}
      </div>
      <div className="package-menu-preview__grid">
        {sections.map((section) => (
          <span key={section.title}>
            <b>{section.title}</b>
            <small>{section.options.slice(0, compact ? 2 : 4).join(" / ")}</small>
          </span>
        ))}
      </div>
    </div>
  );
}

export function MusicOptionCard({ option, active = false, onSelect }) {
  const Icon = option.id === "dj" ? Disc3 : option.id === "live" ? Mic2 : Volume2;

  return (
    <button
      type="button"
      className={`music-option-card ${active ? "is-active" : ""} ${
        option.available ? "" : "is-unavailable"
      }`}
      onClick={option.available ? onSelect : undefined}
      disabled={!option.available}
    >
      <Icon size={19} />
      <span>
        <strong>{option.label}</strong>
        <small>
          {option.available
            ? option.price
              ? `+ ֏${option.price.toLocaleString("en-US")}`
              : "Included"
            : "Not available"}
        </small>
      </span>
    </button>
  );
}

export function DetailsInfoRow({ venue }) {
  const items = [
    {
      icon: <Users size={20} />,
      value: `${venue.minGuests} – ${venue.maxGuests}`,
      label: "guests",
    },
    {
      icon: <Gift size={20} />,
      value: "Event",
      label: "Space",
    },
    {
      icon: <DollarSign size={20} />,
      value: `From ֏${venue.priceFrom.toLocaleString("en-US")}`,
      label: "/ person",
    },
    {
      icon: <BadgeCheck size={20} />,
      value: venue.availability.label,
      label: venue.availability.nextAvailable,
    },
  ];

  return (
    <div className="details-info-row">
      {items.map((item) => (
        <div className="details-info-item" key={`${item.value}-${item.label}`}>
          <span>{item.icon}</span>
          <strong>{item.value}</strong>
          <small>{item.label}</small>
        </div>
      ))}
    </div>
  );
}

export function VenueRealityNotes({ venue }) {
  const policies = venue.policies || {};

  return (
    <section className="venue-reality-card">
      <h2>Booking Details</h2>
      <div className="venue-reality-card__grid">
        <span>
          <strong>Next available</strong>
          {venue.availability.nextAvailable}
        </span>
        <span>
          <strong>Response time</strong>
          {venue.responseTime}
        </span>
        <span>
          <strong>Deposit</strong>
          {policies.depositPolicy || venue.depositPolicy}
        </span>
        <span>
          <strong>Changes</strong>
          {policies.cancellationPolicy || venue.cancellationPolicy}
        </span>
        <span>
          <strong>Cake</strong>
          {policies.cakePolicy || "By request"}
        </span>
        <span>
          <strong>Music</strong>
          {policies.musicPolicy || "Venue rules apply"}
        </span>
      </div>
    </section>
  );
}

export function ReviewCard({ review }) {
  return (
    <article className="review-card">
      <div className="review-card__header">
        <strong>{review.author}</strong>
        <span className="rating">
          <Star size={14} fill="currentColor" />
          {review.rating}
        </span>
      </div>
      <small>{review.eventType}</small>
      <p>{review.text}</p>
    </article>
  );
}

export function LocationLine({ children }) {
  return (
    <p className="location-line">
      <MapPin size={16} />
      {children}
    </p>
  );
}

export function RatingLine({ rating, reviewsCount }) {
  return (
    <p className="rating-line">
      <Star size={16} fill="currentColor" />
      <strong>{rating}</strong>
      <span>({reviewsCount} reviews)</span>
    </p>
  );
}

export function MatchExplanation({ venue }) {
  if (!venue.matchScore) return null;

  return (
    <div className="match-explanation">
      <Sparkles size={17} />
      <span>
        <strong>{venue.matchScore}% ML match</strong>
        {venue.matchReason}
      </span>
    </div>
  );
}

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function AvailabilityCalendar({ venue, month = 4, year = 2025 }) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const monthName = new Intl.DateTimeFormat("en-US", { month: "long" }).format(
    new Date(year, month, 1)
  );
  const cells = [
    ...Array.from({ length: firstDay }, (_, index) => ({
      id: `blank-${index}`,
      blank: true,
    })),
    ...Array.from({ length: daysInMonth }, (_, index) => {
      const day = index + 1;
      const dateLabel = `${monthName} ${day}, ${year}`;
      const slots = venue.availabilitySlots.filter((slot) => slot.date === dateLabel);
      const busyByDate = venue.availability.busyDates?.includes(dateLabel);
      const status = slots[0]?.status || (busyByDate ? "booked" : "available");
      const timeLabel = slots.length
        ? slots.map((slot) => slot.startTime.replace(":00 ", "")).join(", ")
        : "Open";

      return {
        id: dateLabel,
        day,
        status,
        timeLabel,
      };
    }),
  ];

  return (
    <div className="availability-calendar">
      <div className="availability-calendar__header">
        <div>
          <h3>{monthName} {year}</h3>
          <p>Full mock calendar for event requests</p>
        </div>
        <div className="availability-calendar__legend">
          <span className="is-available">Available</span>
          <span className="is-requested">Requested</span>
          <span className="is-booked">Booked</span>
          <span className="is-blocked">Blocked</span>
        </div>
      </div>

      <div className="availability-calendar__weekdays">
        {weekDays.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>

      <div className="availability-calendar__grid">
        {cells.map((cell) =>
          cell.blank ? (
            <span key={cell.id} className="availability-day availability-day--blank" />
          ) : (
            <span
              key={cell.id}
              className={`availability-day availability-day--${cell.status}`}
            >
              <strong>{cell.day}</strong>
              <small>{cell.timeLabel}</small>
            </span>
          )
        )}
      </div>
    </div>
  );
}
