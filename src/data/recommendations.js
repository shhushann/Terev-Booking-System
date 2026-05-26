export const eventTypeGuides = {
  corporate: {
    title: "Corporate Event Venues",
    requestLabel: "Corporate Event",
    helper:
      "Professional spaces with projectors, audio systems, private rooms, reliable seating, and group menus.",
    requiredAmenities: ["projector", "audio", "wifi"],
    preferredAmenities: ["private-room", "wheelchair", "parking"],
    preferredStyles: ["Conference Room", "Conference Hall", "Private Room", "Event Hall", "Group Dining"],
    fitLabel: "Best for Corporate",
    packageTerms: ["corporate", "business", "conference", "meeting"],
  },
  birthdays: {
    title: "Birthday Venues",
    requestLabel: "Birthday",
    helper:
      "Warm venues with music, cake-friendly policies, celebration packages, and group-friendly menus.",
    requiredAmenities: ["music"],
    preferredAmenities: ["bar", "dance", "family-friendly", "photo-zone"],
    preferredStyles: ["Event Hall", "Restaurant Hall", "Terrace", "Group Dining"],
    fitLabel: "Birthday Friendly",
    packageTerms: ["birthday", "celebration", "cake"],
  },
  celebrations: {
    title: "Celebration Venues",
    requestLabel: "Celebration",
    helper:
      "Festive spaces with live music, terraces, dance floors, banquet options, and larger group capacity.",
    requiredAmenities: ["music"],
    preferredAmenities: ["dance", "terrace", "bar", "audio"],
    preferredStyles: ["Large Event Hall", "Large Banquet Hall", "Terrace", "Full Venue", "Event Hall"],
    fitLabel: "Great for Large Groups",
    packageTerms: ["celebration", "banquet", "reception", "premium"],
  },
  private: {
    title: "Private Gathering Spaces",
    requestLabel: "Private Gathering",
    helper:
      "Private rooms, quiet zones, intimate dining, and smaller spaces with stronger privacy.",
    requiredAmenities: ["private-room"],
    preferredAmenities: ["wifi", "city-view"],
    preferredStyles: ["Private Room", "Small Gathering", "VIP Private Hall", "Private Dining"],
    fitLabel: "Private Room Available",
    packageTerms: ["private", "intimate", "shared"],
  },
  family: {
    title: "Family Gathering Venues",
    requestLabel: "Family Gathering",
    helper:
      "Family-friendly restaurants with Armenian cuisine, comfortable seating, and child-friendly policies.",
    requiredAmenities: ["family-friendly"],
    preferredAmenities: ["private-room", "wifi"],
    preferredStyles: ["Dining Hall", "Restaurant Hall", "Group Dining"],
    fitLabel: "Family Friendly",
    packageTerms: ["family", "armenian", "traditional"],
  },
  rooftop: {
    title: "Rooftop Event Venues",
    requestLabel: "Rooftop Event",
    helper:
      "Rooftops, terraces, skyline views, outdoor seating, and evening-ready event packages.",
    requiredAmenities: ["terrace", "city-view"],
    preferredAmenities: ["bar", "music", "audio"],
    preferredStyles: ["Rooftop", "Terrace", "Lounge Area", "Outdoor Event Space"],
    fitLabel: "Rooftop View",
    packageTerms: ["rooftop", "sky", "evening", "cocktail"],
  },
};

const budgetCeilings = {
  "Under ֏10,000": 10000,
  "֏10,000 – 15,000": 15000,
  "֏15,000 – 20,000": 20000,
  "֏20,000 – 30,000": 30000,
  "֏30,000+": 50000,
};

const availabilityWeight = {
  available: 16,
  requested: 6,
  limited: 6,
  booked: -22,
  blocked: -28,
  packed: -18,
};

export const defaultFilters = {
  eventType: "",
  search: "",
  date: "May 25, 2025",
  time: "7:00 PM",
  guests: 60,
  district: "All",
  budget: "֏15,000 – 20,000",
  style: "Any",
  amenities: [],
  privacy: "Any",
  indoorOutdoor: "Any",
  rating: "Any",
  availability: "Any",
  sort: "Best match",
};

export function getBudgetCeiling(budget) {
  if (!budget || budget === "Any") return Infinity;
  return budgetCeilings[budget] || Infinity;
}

export function normalizeText(value) {
  return String(value || "").toLowerCase().trim();
}

export function getSelectedEventGuide(eventType) {
  return eventTypeGuides[eventType] || {
    title: "Venues",
    requestLabel: "Corporate Event",
    helper: "Find event-ready restaurants and venues in Yerevan.",
    requiredAmenities: [],
    preferredAmenities: [],
    preferredStyles: [],
    fitLabel: "Strong Match",
    packageTerms: [],
  };
}

export function getAvailabilityForSlot(venue, date, time) {
  const selectedTime = parseTimeToMinutes(time);
  const matchingSlots = venue.availabilitySlots?.filter((slot) => {
    if (date && slot.date !== date) return false;
    if (!time) return true;
    return (
      parseTimeToMinutes(slot.startTime) <= selectedTime &&
      parseTimeToMinutes(slot.endTime) >= selectedTime
    );
  });

  if (!matchingSlots?.length) {
    return {
      status: venue.availability?.status || "available",
      label: venue.availability?.label || "Available",
    };
  }

  if (matchingSlots.some((slot) => slot.status === "available")) {
    return { status: "available", label: "Available" };
  }

  if (matchingSlots.some((slot) => slot.status === "requested")) {
    return { status: "requested", label: "Limited availability" };
  }

  return { status: matchingSlots[0].status, label: "Not available" };
}

function parseTimeToMinutes(value) {
  if (!value) return 0;
  const [timePart, period = "AM"] = String(value).split(" ");
  const [rawHours, rawMinutes = "0"] = timePart.split(":").map(Number);
  let hours = rawHours % 12;
  if (period.toUpperCase() === "PM") hours += 12;
  if (period.toUpperCase() === "AM" && rawHours === 12) hours = 0;
  return hours * 60 + rawMinutes;
}

function packageSupportsEvent(packageItem, eventType) {
  if (!eventType) return true;
  return packageItem.eventType === eventType;
}

function venueTextIndex(venue) {
  return [
    venue.name,
    venue.displayName,
    venue.district,
    venue.location,
    venue.address,
    venue.cuisineType,
    venue.tags?.join(" "),
    venue.amenities?.join(" "),
    venue.spaces?.map((space) => `${space.name} ${space.type} ${space.amenities?.join(" ")}`).join(" "),
    venue.packages
      ?.map((item) => {
        const menuText = item.sampleMenu?.sections
          ?.map((section) => `${section.title} ${section.options?.join(" ")}`)
          .join(" ");
        return `${item.name} ${item.eventType} ${item.includes?.join(" ")} ${menuText || ""}`;
      })
      .join(" "),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

export function calculateEventFitScore(venue, selectedEventType, filters = defaultFilters) {
  const guide = getSelectedEventGuide(selectedEventType);
  const guests = Number(filters.guests) || 0;
  const budgetCeiling = getBudgetCeiling(filters.budget);
  const availability = getAvailabilityForSlot(venue, filters.date, filters.time);
  const capacityFit = guests >= venue.minGuests && guests <= venue.maxGuests;
  const closeCapacity =
    guests > 0 && guests >= venue.minGuests * 0.75 && guests <= venue.maxGuests * 1.25;
  const aboveBudget = Number.isFinite(budgetCeiling) && venue.priceFrom > budgetCeiling;
  const hasRequiredAmenities = guide.requiredAmenities.filter((amenity) =>
    venue.amenities.includes(amenity)
  ).length;
  const hasPreferredAmenities = guide.preferredAmenities.filter((amenity) =>
    venue.amenities.includes(amenity)
  ).length;
  const hasPreferredStyle = venue.spaces.some((space) =>
    guide.preferredStyles.includes(space.type)
  );
  const hasPrivateSpace = venue.spaces.some(
    (space) => space.privacyLevel === "Private" || space.amenities.includes("private-room")
  );
  const hasEventPackage = venue.packages.some((item) =>
    packageSupportsEvent(item, selectedEventType)
  );
  const districtFit =
    !filters.district || filters.district === "All" || venue.district.includes(filters.district);

  let score = 32;
  score += Math.round((venue.rating - 4) * 8);
  score += availabilityWeight[availability.status] ?? 0;
  score += capacityFit ? 16 : closeCapacity ? 5 : -20;
  score += aboveBudget ? -15 : 11;
  score += guide.requiredAmenities.length
    ? Math.round((hasRequiredAmenities / guide.requiredAmenities.length) * 15)
    : 6;
  score += Math.min(10, hasPreferredAmenities * 3);
  score += hasPreferredStyle ? 8 : 0;
  score += hasEventPackage ? 8 : -8;
  score += selectedEventType && venue.eventTypes.includes(selectedEventType) ? 18 : -20;
  score += hasPrivateSpace && ["corporate", "private", "family"].includes(selectedEventType) ? 6 : 0;
  score += districtFit ? 3 : -4;

  const warnings = [];
  if (!capacityFit && guests > venue.maxGuests) warnings.push("Capacity too small for your guest count.");
  if (!capacityFit && guests < venue.minGuests) warnings.push("Guest count below venue minimum.");
  if (aboveBudget) warnings.push("Above selected budget.");
  if (["booked", "blocked"].includes(availability.status)) warnings.push("Selected time is not available.");

  if (guide.requiredAmenities.length && hasRequiredAmenities < guide.requiredAmenities.length) {
    const requiredRatio = hasRequiredAmenities / guide.requiredAmenities.length;
    score = Math.min(score, requiredRatio >= 0.66 ? 90 : requiredRatio >= 0.33 ? 82 : 70);
  }
  if (selectedEventType && !venue.eventTypes.includes(selectedEventType)) {
    score = Math.min(score, 78);
  }
  if (!capacityFit) {
    score = Math.min(score, closeCapacity ? 76 : 62);
  }
  if (aboveBudget) {
    score = Math.min(score, 84);
  }
  if (["booked", "blocked"].includes(availability.status)) {
    score = Math.min(score, 58);
  }

  let strength = "Good match";
  const percent = Math.max(20, Math.min(98, score));
  if (percent >= 88) strength = "Strong match";
  if (percent >= 94) strength = "Excellent match";
  if (warnings.length) strength = "Possible match";

  return {
    matchScore: percent,
    matchStrength: strength,
    matchLabel: guide.fitLabel,
    matchReason: buildMatchReason({
      capacityFit,
      aboveBudget,
      availability,
      hasEventPackage,
      hasRequiredAmenities,
      guide,
    }),
    warnings,
    availability,
  };
}

function buildMatchReason({
  capacityFit,
  aboveBudget,
  availability,
  hasEventPackage,
  hasRequiredAmenities,
  guide,
}) {
  const reasons = [];
  if (capacityFit) reasons.push("guest fit");
  if (!aboveBudget) reasons.push("budget fit");
  if (availability.status === "available") reasons.push("available");
  if (hasEventPackage) reasons.push("package match");
  if (hasRequiredAmenities) reasons.push(`${guide.fitLabel.toLowerCase()}`);
  return reasons.slice(0, 3).join(" • ") || "rated well for events";
}

export function getEventAwareVenues(venues, filters = defaultFilters) {
  const search = normalizeText(filters.search);
  const budgetCeiling = getBudgetCeiling(filters.budget);

  const scored = venues
    .map((venue) => {
      const fit = calculateEventFitScore(venue, filters.eventType, filters);
      return {
        ...venue,
        ...fit,
        availabilityForSelectedSlot: fit.availability,
      };
    })
    .filter((venue) => {
      if (search && !venueTextIndex(venue).includes(search)) return false;
      if (filters.district !== "All" && !venue.district.includes(filters.district)) return false;
      if (filters.style !== "Any" && !venue.spaces.some((space) => space.type.includes(filters.style))) return false;
      if (filters.privacy !== "Any" && !venue.spaces.some((space) => space.privacyLevel === filters.privacy)) return false;
      if (filters.indoorOutdoor !== "Any" && !venue.spaces.some((space) => space.indoorOutdoor === filters.indoorOutdoor)) return false;
      if (filters.rating !== "Any" && venue.rating < Number(filters.rating)) return false;
      if (filters.availability !== "Any" && venue.availabilityForSelectedSlot.status !== filters.availability) return false;
      if (filters.amenities.length && !filters.amenities.every((amenity) => venue.amenities.includes(amenity))) return false;

      // Keep above-budget and over-capacity venues visible, but only if they are close enough
      // to be useful. The warning and score make the tradeoff explicit.
      if (Number.isFinite(budgetCeiling) && venue.priceFrom > budgetCeiling * 1.8) return false;
      if (filters.guests && venue.maxGuests < Number(filters.guests) * 0.5) return false;

      return true;
    });

  return sortVenues(scored, filters.sort);
}

export function sortVenues(venues, sort) {
  const items = [...venues];

  if (sort === "Highest rated") {
    return items.sort((a, b) => b.rating - a.rating);
  }

  if (sort === "Lowest price") {
    return items.sort((a, b) => a.priceFrom - b.priceFrom);
  }

  if (sort === "Highest capacity") {
    return items.sort((a, b) => b.maxGuests - a.maxGuests);
  }

  if (sort === "Available first") {
    return items.sort((a, b) => {
      const aAvailable = a.availabilityForSelectedSlot.status === "available" ? 1 : 0;
      const bAvailable = b.availabilityForSelectedSlot.status === "available" ? 1 : 0;
      return bAvailable - aAvailable || b.matchScore - a.matchScore;
    });
  }

  return items.sort((a, b) => b.matchScore - a.matchScore);
}

export function estimateRequestTotal(venue, request) {
  const selectedPackage =
    venue.packages.find((item) => item.id === request.packageId) ||
    venue.menuPackages?.find((item) => item.id === request.menuPackageId) ||
    venue.packages[0];
  const guests = Number(request.guests) || 0;
  const pricePerPerson = selectedPackage?.pricePerPerson || selectedPackage?.price || venue.priceFrom;
  const subtotal = pricePerPerson * guests;
  const serviceChargePercent = venue.policies?.serviceChargePercent || 0;
  const serviceCharge = Math.round(subtotal * (serviceChargePercent / 100));
  const total = subtotal + serviceCharge;
  const depositPercent = selectedPackage?.depositPercent || venue.policies?.depositPercent || 0;
  const deposit = Math.round(total * (depositPercent / 100));

  return {
    selectedPackage,
    pricePerPerson,
    subtotal,
    serviceCharge,
    total,
    deposit,
    depositPercent,
  };
}
