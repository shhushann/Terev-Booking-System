import { useEffect, useMemo, useState } from "react";
import { bookingApi } from "./api/bookingApi.js";
import { PhoneFrame, WebNavbar } from "./components/Layout.jsx";
import {
  amenities,
  bookingRequest,
  eventTypes,
  loyaltyProfile,
  venues,
} from "./data/mockData.js";
import {
  defaultFilters,
  estimateRequestTotal,
  getEventAwareVenues,
  getSelectedEventGuide,
} from "./data/recommendations.js";
import WelcomeScreen from "./screens/WelcomeScreen.jsx";
import HomeScreen from "./screens/HomeScreen.jsx";
import VenueDiscoveryScreen from "./screens/VenueDiscoveryScreen.jsx";
import VenueDetailsScreen from "./screens/VenueDetailsScreen.jsx";
import EventRequestScreen from "./screens/EventRequestScreen.jsx";
import RequestSentScreen from "./screens/RequestSentScreen.jsx";
import RequestReviewScreen from "./screens/RequestReviewScreen.jsx";
import {
  BookingsScreen,
  FavoritesScreen,
  ProfileScreen,
  RequestDetailsScreen,
  RestaurantDashboardScreen,
} from "./screens/UtilityScreens.jsx";

const storageKeys = {
  favorites: "terev:favorites",
  requests: "terev:requests",
  filters: "terev:lastFilters",
};

const demoRequests = [
  {
    id: "TRV-2025-00120",
    venueId: "green-bean",
    eventTypeId: "private",
    eventType: "Private Gathering",
    date: "May 28, 2025",
    time: "7:00 PM",
    guests: 24,
    spaceId: "cafe-zone",
    packageId: "green-bean-private-gathering",
    budgetRange: "֏10,000 – 15,000",
    contactName: "Demo Guest",
    phone: "+374 91 000 000",
    email: "guest@example.com",
    specialRequests: "Quiet corner preferred.",
    status: "Confirmed",
    createdAt: "2025-05-12T10:30:00.000Z",
    venueMessage: "Confirmed for 7 PM. Deposit can be paid at the venue.",
  },
  {
    id: "TRV-2025-00121",
    venueId: "forty-four",
    eventTypeId: "rooftop",
    eventType: "Rooftop Event",
    date: "May 25, 2025",
    time: "8:00 PM",
    guests: 45,
    spaceId: "rooftop-lounge",
    packageId: "forty-four-rooftop-evening",
    budgetRange: "֏20,000 – 30,000",
    contactName: "Demo Guest",
    phone: "+374 91 000 000",
    email: "guest@example.com",
    specialRequests: "Open to another evening if May 25 is unavailable.",
    status: "Restaurant suggested another time",
    createdAt: "2025-05-14T14:00:00.000Z",
    venueMessage: "May 25 is booked. June 7 at 7 PM is available.",
  },
  {
    id: "TRV-2025-00113",
    venueId: "tavern-yerevan",
    eventTypeId: "family",
    eventType: "Family Gathering",
    date: "April 19, 2025",
    time: "6:00 PM",
    guests: 38,
    spaceId: "family-zone",
    packageId: "tavern-yerevan-family-feast",
    budgetRange: "֏10,000 – 15,000",
    contactName: "Demo Guest",
    phone: "+374 91 000 000",
    email: "guest@example.com",
    specialRequests: "Two high chairs please.",
    status: "Completed",
    createdAt: "2025-04-01T09:00:00.000Z",
    venueMessage: "Event completed. Thank you for using Terev.",
  },
];

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage can fail in private contexts; the app still works in memory.
  }
}

function mergeRequests(primaryRequests, fallbackRequests) {
  const seen = new Set();
  return [...primaryRequests, ...fallbackRequests].filter((request) => {
    if (!request?.id || seen.has(request.id)) return false;
    seen.add(request.id);
    return true;
  });
}

function buildRequestId(requests) {
  const highestSequence = requests.reduce((highest, request) => {
    const match = String(request.id || "").match(/^TRV-\d{4}-(\d+)$/);
    return match ? Math.max(highest, Number(match[1])) : highest;
  }, 123);

  return `TRV-${new Date().getFullYear()}-${String(highestSequence + 1).padStart(5, "0")}`;
}

function findVenue(venueId) {
  return venues.find((venue) => venue.id === venueId) || venues[0];
}

export default function App() {
  const [screen, setScreen] = useState("welcome");
  const [selectedVenueId, setSelectedVenueId] = useState("dargett");
  const [selectedRequestId, setSelectedRequestId] = useState("");
  const [detailsOrigin, setDetailsOrigin] = useState("home");
  const [filters, setFilters] = useState(() => {
    const stored = readStorage(storageKeys.filters, {});
    return {
      ...defaultFilters,
      ...stored,
      amenities: Array.isArray(stored.amenities) ? stored.amenities : [],
    };
  });
  const [favorites, setFavorites] = useState(
    () => new Set(readStorage(storageKeys.favorites, ["dargett"]))
  );
  const [draftRequest, setDraftRequest] = useState({
    ...bookingRequest,
    eventTypeId: "corporate",
  });
  const [submittedRequests, setSubmittedRequests] = useState(() =>
    readStorage(storageKeys.requests, demoRequests)
  );
  const [reviewsByVenue, setReviewsByVenue] = useState(() =>
    Object.fromEntries(venues.map((venue) => [venue.id, venue.reviews]))
  );
  const [isSubmittingRequest, setIsSubmittingRequest] = useState(false);

  useEffect(() => {
    let cancelled = false;

    bookingApi
      .listRequests()
      .then((requests) => {
        if (cancelled || !Array.isArray(requests)) return;
        const localRequests = readStorage(storageKeys.requests, demoRequests);
        setSubmittedRequests(mergeRequests(requests, localRequests));
      })
      .catch(() => {
        // The frontend still works as an offline prototype through localStorage.
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    writeStorage(storageKeys.filters, filters);
  }, [filters]);

  useEffect(() => {
    writeStorage(storageKeys.favorites, [...favorites]);
  }, [favorites]);

  useEffect(() => {
    writeStorage(storageKeys.requests, submittedRequests);
  }, [submittedRequests]);

  const rankedVenues = useMemo(
    () => getEventAwareVenues(venues, filters),
    [filters]
  );

  const allVenuesWithCurrentFit = useMemo(
    () => getEventAwareVenues(venues, { ...filters, search: "", district: "All" }),
    [filters]
  );

  const selectedVenue = useMemo(() => {
    const venue =
      allVenuesWithCurrentFit.find((item) => item.id === selectedVenueId) ||
      findVenue(selectedVenueId);

    return {
      ...venue,
      reviews: reviewsByVenue[venue.id] || venue.reviews,
    };
  }, [allVenuesWithCurrentFit, reviewsByVenue, selectedVenueId]);

  const selectedRequest = useMemo(
    () =>
      submittedRequests.find((request) => request.id === selectedRequestId) ||
      submittedRequests[0],
    [selectedRequestId, submittedRequests]
  );

  const toggleFavorite = (venueId) => {
    setFavorites((current) => {
      const next = new Set(current);
      if (next.has(venueId)) next.delete(venueId);
      else next.add(venueId);
      return next;
    });
  };

  const navigateFromBottom = (target) => {
    if (target === "how") {
      setScreen("home");
      window.setTimeout(() => {
        document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
      }, 0);
      return;
    }

    if (target === "bookings") {
      setScreen("bookings");
      return;
    }

    if (["home", "venues", "favorites", "profile"].includes(target)) {
      setScreen(target);
    }
  };

  const goHome = () => setScreen("home");

  const selectEventType = (eventTypeId) => {
    const guide = getSelectedEventGuide(eventTypeId);

    setFilters((current) => ({
      ...current,
      eventType: eventTypeId,
      sort: "Best match",
    }));
    setDraftRequest((current) => ({
      ...current,
      eventTypeId,
      eventType: guide.requestLabel,
    }));
    setScreen("venues");
  };

  const openVenue = (venueId, origin = screen) => {
    setSelectedVenueId(venueId);
    setDetailsOrigin(origin);
    setScreen("details");
  };

  const startEventRequest = (venueId = selectedVenue.id, packageId = "") => {
    const venue = allVenuesWithCurrentFit.find((item) => item.id === venueId) || findVenue(venueId);
    const guide = getSelectedEventGuide(filters.eventType || venue.eventTypes[0]);
    const selectedPackage =
      venue.packages.find((item) => item.id === packageId) ||
      venue.packages.find((item) => item.eventType === filters.eventType) ||
      venue.packages[0];
    const selectedSpace =
      venue.spaces.find(
        (space) =>
          Number(filters.guests) >= space.minGuests &&
          Number(filters.guests) <= space.maxGuests
      ) || venue.spaces[0];
    const firstAvailableMusic =
      venue.musicOptions.find((option) => option.available) || venue.musicOptions[0];

    setSelectedVenueId(venue.id);
    setDraftRequest((current) => ({
      ...current,
      venueId: venue.id,
      eventTypeId: filters.eventType || venue.eventTypes[0],
      eventType: guide.requestLabel,
      date: filters.date,
      time: filters.time,
      guests: Number(filters.guests) || current.guests,
      budgetRange: filters.budget === "Any" ? current.budgetRange : filters.budget,
      spaceId: selectedSpace?.id || "",
      packageId: selectedPackage?.id || "",
      menuPackageId: selectedPackage?.id || "",
      musicOption: firstAvailableMusic?.label || "House audio system",
      availabilityAcknowledged: false,
    }));
    setScreen("request");
  };

  const submitRequest = async () => {
    if (isSubmittingRequest) return;

    const venue = findVenue(draftRequest.venueId);
    const estimate = estimateRequestTotal(venue, draftRequest);
    const requestPayload = {
      ...draftRequest,
      estimatedTotal: estimate.total,
      depositAmount: estimate.deposit,
    };

    setIsSubmittingRequest(true);

    try {
      const createdRequest = await bookingApi.createRequest(requestPayload);
      setSubmittedRequests((current) => [
        createdRequest,
        ...current.filter((request) => request.id !== createdRequest.id),
      ]);
      setSelectedRequestId(createdRequest.id);
    } catch {
      const requestId = buildRequestId(submittedRequests);
      const fallbackRequest = {
        ...requestPayload,
        id: requestId,
        status: "Pending",
        createdAt: new Date().toISOString(),
        venueMessage:
          "The venue is reviewing your request and will reply through your selected confirmation method.",
      };

      setSubmittedRequests((current) => [fallbackRequest, ...current]);
      setSelectedRequestId(requestId);
    } finally {
      setIsSubmittingRequest(false);
    }

    setScreen("sent");
  };

  const updateRequestStatus = (requestId, status, message) => {
    setSubmittedRequests((current) =>
      current.map((request) =>
        request.id === requestId
          ? {
              ...request,
              status,
              venueMessage: message || request.venueMessage,
            }
          : request
      )
    );

    bookingApi
      .updateRequestStatus(requestId, status, message)
      .then((updatedRequest) => {
        setSubmittedRequests((current) =>
          current.map((request) =>
            request.id === requestId ? updatedRequest : request
          )
        );
      })
      .catch(() => {
        // Keep the optimistic local update if the Python API is unavailable.
      });
  };

  const addReview = (venueId, review) => {
    setReviewsByVenue((current) => ({
      ...current,
      [venueId]: [
        {
          ...review,
          id: `${venueId}-${Date.now()}`,
        },
        ...(current[venueId] || []),
      ],
    }));
  };

  const screens = {
    welcome: <WelcomeScreen onGetStarted={goHome} />,
    home: (
      <HomeScreen
        venues={allVenuesWithCurrentFit}
        eventTypes={eventTypes}
        favorites={favorites}
        selectedEventType={filters.eventType}
        filters={filters}
        setFilters={setFilters}
        onFavorite={toggleFavorite}
        onVenueOpen={(venueId) => openVenue(venueId, "home")}
        onQuickRequest={(venueId) => startEventRequest(venueId)}
        onNavigate={navigateFromBottom}
        onEventTypeSelect={selectEventType}
        onExplore={() => setScreen("venues")}
        onRequestEvent={() => startEventRequest()}
      />
    ),
    venues: (
      <VenueDiscoveryScreen
        venues={rankedVenues}
        allVenues={allVenuesWithCurrentFit}
        eventTypes={eventTypes}
        amenities={amenities}
        filters={filters}
        setFilters={setFilters}
        favorites={favorites}
        onBack={goHome}
        onFavorite={toggleFavorite}
        onVenueOpen={(venueId) => openVenue(venueId, "venues")}
        onQuickRequest={(venueId) => startEventRequest(venueId)}
      />
    ),
    details: (
      <VenueDetailsScreen
        venue={selectedVenue}
        amenities={amenities}
        favorites={favorites}
        selectedEventType={filters.eventType}
        filters={filters}
        allVenues={allVenuesWithCurrentFit}
        onBack={() => setScreen(detailsOrigin)}
        onFavorite={toggleFavorite}
        onRequest={(packageId) => startEventRequest(selectedVenue.id, packageId)}
        onVenueOpen={(venueId) => openVenue(venueId, "details")}
        onAddReview={addReview}
      />
    ),
    request: (
      <EventRequestScreen
        venue={selectedVenue}
        request={draftRequest}
        filters={filters}
        onChange={setDraftRequest}
        onBack={() => setScreen("details")}
        onContinue={() => setScreen("review")}
      />
    ),
    review: (
      <RequestReviewScreen
        venue={selectedVenue}
        request={draftRequest}
        onBack={() => setScreen("request")}
        onSubmit={submitRequest}
        isSubmitting={isSubmittingRequest}
      />
    ),
    sent: (
      <RequestSentScreen
        venue={findVenue(selectedRequest?.venueId || draftRequest.venueId)}
        request={selectedRequest || draftRequest}
        onHome={goHome}
        onViewRequests={() => setScreen("bookings")}
      />
    ),
    favorites: (
      <FavoritesScreen
        venues={allVenuesWithCurrentFit}
        favorites={favorites}
        onFavorite={toggleFavorite}
        onVenueOpen={(venueId) => openVenue(venueId, "favorites")}
        onQuickRequest={(venueId) => startEventRequest(venueId)}
        onNavigate={navigateFromBottom}
      />
    ),
    bookings: (
      <BookingsScreen
        requests={submittedRequests}
        venues={venues}
        onHome={goHome}
        onNavigate={navigateFromBottom}
        onRequestOpen={(requestId) => {
          setSelectedRequestId(requestId);
          setScreen("requestDetails");
        }}
      />
    ),
    requestDetails: (
      <RequestDetailsScreen
        request={selectedRequest}
        venue={findVenue(selectedRequest?.venueId)}
        onBack={() => setScreen("bookings")}
        onEdit={() => {
          setDraftRequest(selectedRequest);
          setSelectedVenueId(selectedRequest.venueId);
          setScreen("request");
        }}
        onCancel={() =>
          updateRequestStatus(
            selectedRequest.id,
            "Cancelled",
            "Request cancelled by guest."
          )
        }
      />
    ),
    profile: (
      <ProfileScreen
        loyaltyProfile={loyaltyProfile}
        favoritesCount={favorites.size}
        onNavigate={navigateFromBottom}
        onDashboard={() => setScreen("restaurantDashboard")}
      />
    ),
    restaurantDashboard: (
      <RestaurantDashboardScreen
        requests={submittedRequests}
        venues={venues}
        onBack={() => setScreen("profile")}
        onUpdateStatus={updateRequestStatus}
      />
    ),
  };

  const navActive =
    screen === "requestDetails"
      ? "requestDetails"
      : screen === "restaurantDashboard"
        ? "profile"
        : screen;

  return (
    <PhoneFrame>
      <WebNavbar
        active={navActive}
        onNavigate={navigateFromBottom}
        onDashboard={() => setScreen("restaurantDashboard")}
        onRequest={() => startEventRequest(selectedVenue.id)}
      />
      {screens[screen]}
    </PhoneFrame>
  );
}
