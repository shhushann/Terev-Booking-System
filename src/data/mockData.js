// Mock data stays intentionally separate from UI so the prototype can later
// connect to a backend, Excel sheet, CSV, or a real recommendation service.

export const eventTypes = [
  {
    id: "corporate",
    label: "Corporate Events",
    shortLabel: "Corporate",
    icon: "briefcase",
  },
  {
    id: "birthdays",
    label: "Birthdays",
    shortLabel: "Birthdays",
    icon: "cake",
  },
  {
    id: "celebrations",
    label: "Celebrations",
    shortLabel: "Celebrations",
    icon: "gift",
  },
  {
    id: "private",
    label: "Private Gatherings",
    shortLabel: "Private",
    icon: "users",
  },
  {
    id: "family",
    label: "Family Gatherings",
    shortLabel: "Family",
    icon: "home",
  },
  {
    id: "rooftop",
    label: "Rooftop Events",
    shortLabel: "Rooftop",
    icon: "building",
  },
];

export const amenities = [
  { id: "audio", label: "Audio System", icon: "audio" },
  { id: "projector", label: "Projector", icon: "projector" },
  { id: "music", label: "Live Music", icon: "music" },
  { id: "dj", label: "DJ Setup", icon: "music-2" },
  { id: "valet", label: "Valet Parking", icon: "parking" },
  { id: "wifi", label: "Wi-Fi", icon: "wifi" },
  { id: "private-room", label: "Private Room", icon: "door" },
  { id: "terrace", label: "Terrace", icon: "sun" },
  { id: "family-friendly", label: "Family Friendly", icon: "heart" },
  { id: "city-view", label: "City View", icon: "map" },
  { id: "bar", label: "Bar", icon: "wine" },
  { id: "dance", label: "Dance Floor", icon: "music-2" },
  { id: "parking", label: "Parking", icon: "car" },
  { id: "wheelchair", label: "Wheelchair Access", icon: "accessibility" },
  { id: "menu-tasting", label: "Menu Tasting", icon: "menu" },
  { id: "photo-zone", label: "Photo Zone", icon: "camera" },
  { id: "cake", label: "Cake Service", icon: "cake" },
  { id: "decor", label: "Decorations", icon: "gift" },
];

const baseVenues = [
  {
    id: "dargett",
    name: "Dargett Brewpub",
    displayName: "Dargett Craft Beer & Kitchen",
    district: "Kentron",
    location: "72 Aram Street, Yerevan",
    cuisineType: "Craft beer, pub food, European",
    rating: 4.8,
    reviewsCount: 530,
    minGuests: 30,
    maxGuests: 120,
    priceFrom: 15000,
    image: "dargett",
    tags: ["Craft Beer", "Corporate", "Group Dining"],
    sourceNote:
      "Dargett is publicly described as Armenia's first craft beer house/brewpub with 20+ craft beers and a central Yerevan location. Capacity and package prices are demo estimates.",
    description:
      "A central Yerevan craft beer venue suitable for relaxed corporate dinners, birthday gatherings, and informal group events. Strong fit for guests who want a warm pub atmosphere, drinks, and shared food.",
    spaces: [
      {
        id: "main-hall",
        name: "Main Hall",
        type: "Event Space",
        minGuests: 40,
        maxGuests: 120,
        minSpend: 600000,
        pricePerPersonFrom: 15000,
        amenities: ["audio", "music", "bar", "wifi"],
        image: "dargett",
      },
      {
        id: "semi-private-zone",
        name: "Semi-Private Zone",
        type: "Group Dining",
        minGuests: 20,
        maxGuests: 50,
        minSpend: 300000,
        pricePerPersonFrom: 15000,
        amenities: ["audio", "bar", "wifi"],
        image: "dargett",
      },
      {
        id: "beer-tasting-corner",
        name: "Beer Tasting Corner",
        type: "Experience Area",
        minGuests: 10,
        maxGuests: 25,
        minSpend: 180000,
        pricePerPersonFrom: 12000,
        amenities: ["bar", "wifi"],
        image: "dargett",
      },
    ],
    amenities: ["audio", "music", "bar", "wifi"],
  },
  {
    id: "green-bean",
    name: "The Green Bean",
    displayName: "The Green Bean",
    district: "Kentron / Arabkir",
    location: "Amiryan Street / Isahakyan Street, Yerevan",
    cuisineType: "Cafe, healthy food, vegetarian-friendly",
    rating: 4.7,
    reviewsCount: 349,
    minGuests: 10,
    maxGuests: 60,
    priceFrom: 9000,
    image: "green-bean",
    tags: ["Cafe", "Healthy", "Private Gathering"],
    sourceNote:
      "The Green Bean is publicly described as a popular Yerevan cafe with vegetarian/healthy options and locations including Amiryan and Isahakyan. Event capacity and packages are demo estimates.",
    description:
      "A warm cafe-style venue for smaller birthdays, friendly gatherings, brunch events, and casual team meetings. Best suited for lighter events rather than large banquet-style celebrations.",
    spaces: [
      {
        id: "cafe-zone",
        name: "Cafe Zone",
        type: "Casual Event Space",
        minGuests: 15,
        maxGuests: 45,
        minSpend: 220000,
        pricePerPersonFrom: 9000,
        amenities: ["wifi", "family-friendly"],
        image: "green-bean",
      },
      {
        id: "quiet-corner",
        name: "Quiet Corner",
        type: "Small Gathering",
        minGuests: 8,
        maxGuests: 20,
        minSpend: 120000,
        pricePerPersonFrom: 8000,
        amenities: ["wifi"],
        image: "green-bean",
      },
    ],
    amenities: ["wifi", "family-friendly"],
  },
  {
    id: "forty-four",
    name: "Forty Four Sky Bar",
    displayName: "Forty Four Sky Lounge",
    district: "Kentron",
    location: "Opera Suite Hotel rooftop, Yerevan",
    cuisineType: "Sky bar, cocktails, lounge",
    rating: 4.6,
    reviewsCount: 142,
    minGuests: 20,
    maxGuests: 60,
    priceFrom: 18000,
    image: "sky-lounge",
    tags: ["Rooftop", "City View", "Evening Events"],
    sourceNote:
      "Forty Four Sky Bar is described as a rooftop venue on the 13th floor of Opera Suite Hotel with city views. Some map listings may vary, so operational status should be verified before production use.",
    description:
      "A rooftop lounge option for evening gatherings, cocktail-style celebrations, and private events with a city-view atmosphere. Strong visual fit for premium and nightlife-oriented bookings.",
    spaces: [
      {
        id: "rooftop-lounge",
        name: "Rooftop Lounge",
        type: "Rooftop",
        minGuests: 20,
        maxGuests: 60,
        minSpend: 500000,
        pricePerPersonFrom: 18000,
        amenities: ["audio", "music", "bar", "city-view", "wifi"],
        image: "sky-lounge",
      },
      {
        id: "cocktail-area",
        name: "Cocktail Area",
        type: "Lounge Area",
        minGuests: 12,
        maxGuests: 30,
        minSpend: 250000,
        pricePerPersonFrom: 16000,
        amenities: ["bar", "city-view", "music"],
        image: "sky-lounge",
      },
    ],
    amenities: ["audio", "music", "bar", "city-view", "wifi"],
  },
  {
    id: "yerevan-sky",
    name: "Yerevan Sky",
    displayName: "Yerevan Sky",
    district: "Kentron",
    location: "Yerevan",
    cuisineType: "Restaurant, panoramic dining",
    rating: 4.5,
    reviewsCount: 95,
    minGuests: 10,
    maxGuests: 80,
    priceFrom: 16000,
    image: "yerevan-sky",
    tags: ["City View", "Corporate", "Romantic"],
    sourceNote:
      "Visit Yerevan describes Yerevan Sky as suitable for corporate parties and notes a private room designed for 10 people with a view. Larger capacities and prices are demo estimates.",
    description:
      "A panoramic restaurant suitable for romantic dinners, small corporate events, and private gatherings. The private room makes it useful for smaller invitation-only events.",
    spaces: [
      {
        id: "private-view-room",
        name: "Private View Room",
        type: "Private Room",
        minGuests: 6,
        maxGuests: 10,
        minSpend: 150000,
        pricePerPersonFrom: 16000,
        amenities: ["private-room", "city-view", "wifi"],
        image: "yerevan-sky",
      },
      {
        id: "main-dining-area",
        name: "Main Dining Area",
        type: "Restaurant Hall",
        minGuests: 20,
        maxGuests: 80,
        minSpend: 450000,
        pricePerPersonFrom: 16000,
        amenities: ["city-view", "music", "wifi"],
        image: "yerevan-sky",
      },
    ],
    amenities: ["private-room", "city-view", "music", "wifi"],
  },
  {
    id: "kamar",
    name: "Kamar Restaurant",
    displayName: "Kamar Restaurant",
    district: "Kentron",
    location: "Yerevan",
    cuisineType: "Modern Armenian",
    rating: 4.6,
    reviewsCount: 120,
    minGuests: 15,
    maxGuests: 100,
    priceFrom: 14000,
    image: "kamar",
    tags: ["Live Music", "Corporate", "Private Rooms"],
    sourceNote:
      "Visit Yerevan describes Kamar as suitable for corporate events and invitation-only events, with private rooms and live music. Exact capacities/prices are demo estimates.",
    description:
      "A modern Armenian restaurant with live music and private rooms, suitable for corporate gatherings, invitation-only events, and celebrations with a more local cultural atmosphere.",
    spaces: [
      {
        id: "private-room-kamar",
        name: "Private Room",
        type: "Private Room",
        minGuests: 12,
        maxGuests: 35,
        minSpend: 250000,
        pricePerPersonFrom: 14000,
        amenities: ["private-room", "music", "wifi"],
        image: "kamar",
      },
      {
        id: "main-hall-kamar",
        name: "Main Hall",
        type: "Event Hall",
        minGuests: 35,
        maxGuests: 100,
        minSpend: 650000,
        pricePerPersonFrom: 14000,
        amenities: ["audio", "music", "wifi"],
        image: "kamar",
      },
    ],
    amenities: ["audio", "music", "private-room", "wifi"],
  },
  {
    id: "ginetun",
    name: "Ginetun",
    displayName: "Ginetun Restaurant",
    district: "Yerevan",
    location: "Yerevan",
    cuisineType: "Traditional Armenian",
    rating: 4.5,
    reviewsCount: 110,
    minGuests: 10,
    maxGuests: 80,
    priceFrom: 12000,
    image: "ginetun",
    tags: ["Traditional", "Private Rooms", "Family"],
    sourceNote:
      "Visit Yerevan describes Ginetun as a traditional Armenian restaurant with bright private rooms. Exact capacities/prices are demo estimates.",
    description:
      "A traditional Armenian restaurant suitable for family celebrations, birthdays, and private gatherings where guests want a classic local food experience.",
    spaces: [
      {
        id: "private-room-ginetun",
        name: "Private Room",
        type: "Private Room",
        minGuests: 8,
        maxGuests: 25,
        minSpend: 180000,
        pricePerPersonFrom: 12000,
        amenities: ["private-room", "family-friendly", "wifi"],
        image: "ginetun",
      },
      {
        id: "family-hall-ginetun",
        name: "Family Hall",
        type: "Dining Hall",
        minGuests: 25,
        maxGuests: 80,
        minSpend: 420000,
        pricePerPersonFrom: 12000,
        amenities: ["audio", "family-friendly", "wifi"],
        image: "ginetun",
      },
    ],
    amenities: ["private-room", "family-friendly", "audio", "wifi"],
  },
  {
    id: "hard-rock-yerevan",
    name: "Hard Rock Cafe Yerevan",
    displayName: "Hard Rock Cafe Yerevan",
    district: "Kentron",
    location: "Yerevan",
    cuisineType: "American, bar, entertainment",
    rating: 4.5,
    reviewsCount: 210,
    minGuests: 40,
    maxGuests: 290,
    priceFrom: 17000,
    image: "hard-rock",
    tags: ["Large Events", "Entertainment", "Terrace"],
    sourceNote:
      "Visit Yerevan lists Hard Rock Cafe Yerevan as having over 1,000 sq. m. of space and total capacity with terrace of 290 pax. Prices and specific room breakdown are demo estimates.",
    description:
      "A large entertainment-focused venue for bigger birthdays, corporate events, branded gatherings, and parties. Strong fit when the user needs a higher-capacity venue with energetic atmosphere.",
    spaces: [
      {
        id: "main-cafe-hall",
        name: "Main Cafe Hall",
        type: "Large Event Hall",
        minGuests: 60,
        maxGuests: 180,
        minSpend: 1200000,
        pricePerPersonFrom: 17000,
        amenities: ["audio", "music", "bar", "wifi", "dance"],
        image: "hard-rock",
      },
      {
        id: "terrace-hard-rock",
        name: "Terrace",
        type: "Terrace",
        minGuests: 40,
        maxGuests: 110,
        minSpend: 750000,
        pricePerPersonFrom: 17000,
        amenities: ["terrace", "bar", "music", "wifi"],
        image: "hard-rock",
      },
      {
        id: "full-venue-hard-rock",
        name: "Full Venue",
        type: "Full Venue",
        minGuests: 150,
        maxGuests: 290,
        minSpend: 2500000,
        pricePerPersonFrom: 17000,
        amenities: ["audio", "music", "bar", "dance", "terrace", "wifi"],
        image: "hard-rock",
      },
    ],
    amenities: ["audio", "music", "bar", "dance", "terrace", "wifi"],
  },
  {
    id: "courtyard-marriott",
    name: "Courtyard by Marriott Yerevan",
    displayName: "Courtyard by Marriott Yerevan",
    district: "Kentron",
    location: "Downtown Yerevan",
    cuisineType: "Hotel events, meetings, catering",
    rating: 4.6,
    reviewsCount: 88,
    minGuests: 20,
    maxGuests: 180,
    priceFrom: 22000,
    image: "courtyard-marriott",
    tags: ["Conference", "Corporate", "Hotel"],
    sourceNote:
      "Marriott states that Courtyard by Marriott Yerevan has adaptable meeting facilities for events of up to 180 attendees, with audiovisual equipment and high-speed internet. Prices are demo estimates.",
    description:
      "A professional hotel-based option for corporate events, workshops, presentations, trainings, and formal gatherings where reliable facilities and AV equipment matter.",
    spaces: [
      {
        id: "meeting-room",
        name: "Meeting Room",
        type: "Conference Room",
        minGuests: 15,
        maxGuests: 50,
        minSpend: 500000,
        pricePerPersonFrom: 22000,
        amenities: ["audio", "projector", "wifi", "wheelchair"],
        image: "courtyard-marriott",
      },
      {
        id: "conference-hall",
        name: "Conference Hall",
        type: "Conference Hall",
        minGuests: 50,
        maxGuests: 180,
        minSpend: 1500000,
        pricePerPersonFrom: 22000,
        amenities: ["audio", "projector", "wifi", "wheelchair"],
        image: "courtyard-marriott",
      },
    ],
    amenities: ["audio", "projector", "wifi", "wheelchair"],
  },
  {
    id: "seven-visions-dvin",
    name: "Seven Visions Resort & Places",
    displayName: "Seven Visions / Dvin Music Hall",
    district: "Kentron",
    location: "Yerevan",
    cuisineType: "Hotel, banquet, national cuisine, large events",
    rating: 4.7,
    reviewsCount: 160,
    minGuests: 50,
    maxGuests: 500,
    priceFrom: 25000,
    image: "seven-visions",
    tags: ["Banquet", "Large Events", "Premium"],
    sourceNote:
      "Seven Visions describes Dvin Music Hall as the largest banquet hall in Armenia and mentions Hayrik restaurant with 188 seats, three VIP chamber halls, and two banquet halls. Prices are demo estimates.",
    description:
      "A premium large-event destination for banquets, formal celebrations, corporate receptions, and high-end private events. Best suited for large budgets and carefully organized occasions.",
    spaces: [
      {
        id: "hayrik-restaurant",
        name: "Hayrik Restaurant",
        type: "Restaurant",
        minGuests: 60,
        maxGuests: 188,
        minSpend: 2200000,
        pricePerPersonFrom: 25000,
        amenities: ["audio", "music", "private-room", "wifi", "parking"],
        image: "seven-visions",
      },
      {
        id: "vip-chamber-hall",
        name: "VIP Chamber Hall",
        type: "VIP Private Hall",
        minGuests: 20,
        maxGuests: 60,
        minSpend: 900000,
        pricePerPersonFrom: 28000,
        amenities: ["private-room", "audio", "projector", "wifi", "parking"],
        image: "seven-visions",
      },
      {
        id: "dvin-music-hall",
        name: "Dvin Music Hall",
        type: "Large Banquet Hall",
        minGuests: 150,
        maxGuests: 500,
        minSpend: 5000000,
        pricePerPersonFrom: 30000,
        amenities: ["audio", "music", "dance", "projector", "parking", "wifi"],
        image: "seven-visions",
      },
    ],
    amenities: ["audio", "music", "dance", "projector", "parking", "wifi"],
  },
  {
    id: "sherep",
    name: "Sherep Restaurant",
    displayName: "Sherep Restaurant",
    district: "Kentron",
    location: "Kentron, Yerevan",
    cuisineType: "Armenian, Eastern European",
    rating: 4.8,
    reviewsCount: 4000,
    minGuests: 20,
    maxGuests: 100,
    priceFrom: 16000,
    image: "sherep",
    tags: ["Armenian", "Group Dining", "Popular"],
    sourceNote:
      "Tripadvisor lists Sherep among highly rated Yerevan restaurants for group/private dining. Exact capacity and package prices are demo estimates.",
    description:
      "A popular central Armenian restaurant option for group dining, visitors, family celebrations, and polished local-cuisine experiences.",
    spaces: [
      {
        id: "group-dining-sherep",
        name: "Group Dining Area",
        type: "Group Dining",
        minGuests: 20,
        maxGuests: 70,
        minSpend: 500000,
        pricePerPersonFrom: 16000,
        amenities: ["wifi", "family-friendly"],
        image: "sherep",
      },
      {
        id: "event-zone-sherep",
        name: "Event Zone",
        type: "Restaurant Event Area",
        minGuests: 40,
        maxGuests: 100,
        minSpend: 900000,
        pricePerPersonFrom: 16000,
        amenities: ["audio", "family-friendly", "wifi"],
        image: "sherep",
      },
    ],
    amenities: ["audio", "family-friendly", "wifi"],
  },
  {
    id: "tavern-yerevan",
    name: "Tavern Yerevan",
    displayName: "Tavern Yerevan",
    district: "Kentron",
    location: "Yerevan",
    cuisineType: "Armenian, Caucasian, barbecue",
    rating: 4.8,
    reviewsCount: 2900,
    minGuests: 20,
    maxGuests: 120,
    priceFrom: 14000,
    image: "tavern-yerevan",
    tags: ["Armenian", "Group Dining", "Family"],
    sourceNote:
      "Tripadvisor lists Tavern Yerevan among top Yerevan restaurants for group dining/private dining. Exact capacity and package prices are demo estimates.",
    description:
      "A well-known Armenian dining option for family gatherings, guest dinners, birthdays, and medium-size celebrations with traditional food.",
    spaces: [
      {
        id: "traditional-hall",
        name: "Traditional Hall",
        type: "Restaurant Hall",
        minGuests: 35,
        maxGuests: 120,
        minSpend: 750000,
        pricePerPersonFrom: 14000,
        amenities: ["audio", "music", "family-friendly", "wifi"],
        image: "tavern-yerevan",
      },
      {
        id: "family-zone",
        name: "Family Zone",
        type: "Group Dining",
        minGuests: 15,
        maxGuests: 40,
        minSpend: 280000,
        pricePerPersonFrom: 14000,
        amenities: ["family-friendly", "wifi"],
        image: "tavern-yerevan",
      },
    ],
    amenities: ["audio", "music", "family-friendly", "wifi"],
  },
];

const availabilityByVenue = {
  dargett: {
    status: "available",
    label: "Available",
    nextAvailable: "May 25, 2025",
    busyDates: ["May 17, 2025", "May 31, 2025"],
  },
  "green-bean": {
    status: "limited",
    label: "Few slots left",
    nextAvailable: "May 28, 2025",
    busyDates: ["May 25, 2025", "June 1, 2025"],
  },
  "forty-four": {
    status: "packed",
    label: "Packed this week",
    nextAvailable: "June 7, 2025",
    busyDates: ["May 25, 2025", "May 30, 2025", "June 1, 2025"],
  },
  "hard-rock-yerevan": {
    status: "limited",
    label: "Limited weekends",
    nextAvailable: "May 29, 2025",
    busyDates: ["May 25, 2025", "June 8, 2025"],
  },
  "seven-visions-dvin": {
    status: "packed",
    label: "Packed for May",
    nextAvailable: "June 12, 2025",
    busyDates: ["May 25, 2025", "May 31, 2025", "June 7, 2025"],
  },
  sherep: {
    status: "packed",
    label: "High demand",
    nextAvailable: "June 5, 2025",
    busyDates: ["May 25, 2025", "May 26, 2025"],
  },
};

const reviewByVenue = {
  dargett: [
    {
      id: "r1",
      author: "Ani M.",
      rating: 5,
      eventType: "Corporate Event",
      text: "The staff handled our company dinner smoothly, and the audio setup was ready before guests arrived.",
    },
  ],
  "green-bean": [
    {
      id: "r2",
      author: "Lilit G.",
      rating: 5,
      eventType: "Private Gathering",
      text: "Perfect for a calm family brunch. Vegetarian options were easy to plan.",
    },
  ],
  "forty-four": [
    {
      id: "r3",
      author: "Mariam A.",
      rating: 4,
      eventType: "Celebration",
      text: "Beautiful view and strong service. Weekend availability needs earlier planning.",
    },
  ],
};

const menuProfiles = {
  armenian: {
    salads: ["Armenian tomato cucumber salad", "Aveluk salad", "Tabbouleh with herbs", "Grilled vegetable salad"],
    appetizers: ["Assorted Armenian cheese", "Lavash chips with dips", "Dolma bites", "Pickled vegetables"],
    mains: ["Khorovats platter", "Harissa with roasted chicken", "Beef kufta", "Seasonal fish with herbs"],
    desserts: ["Gata", "Pakhlava", "Seasonal fruit plate", "Honey cake"],
  },
  healthy: {
    salads: ["Quinoa herb salad", "Green Bean house salad", "Greek salad", "Roasted beetroot salad"],
    appetizers: ["Bruschetta selection", "Hummus with vegetables", "Cheese and fruit board", "Vegetable rolls"],
    mains: ["Grilled chicken with vegetables", "Vegetarian pasta", "Salmon with rice", "Mushroom risotto"],
    desserts: ["Cheesecake bites", "Fruit tart", "Chocolate brownie", "Seasonal fruit plate"],
  },
  pub: {
    salads: ["Caesar salad", "Greek salad", "Dargett garden salad", "Warm chicken salad"],
    appetizers: ["Craft beer snacks", "Bruschetta platter", "Chicken wings", "Cheese and sausage board"],
    mains: ["Brewpub burger", "Grilled chicken steak", "Pork ribs", "Fish and chips"],
    desserts: ["Chocolate brownie", "Cheesecake", "Ice cream trio", "Fruit plate"],
  },
  lounge: {
    salads: ["Burrata tomato salad", "Asian greens salad", "Caesar salad", "Roasted vegetable salad"],
    appetizers: ["Mini bruschetta", "Sushi-style bites", "Cheese board", "Shrimp skewers"],
    mains: ["Chicken supreme", "Beef medallions", "Salmon fillet", "Truffle pasta"],
    desserts: ["Tiramisu", "Chocolate mousse", "Mini tartlets", "Fruit plate"],
  },
  hotel: {
    salads: ["Chef's seasonal salad", "Caesar salad", "Caprese salad", "Mediterranean salad"],
    appetizers: ["Canape selection", "Cheese board", "Mini quiches", "Cold cuts platter"],
    mains: ["Beef tenderloin", "Chicken roulade", "Sea bass fillet", "Vegetarian risotto"],
    desserts: ["Mini dessert set", "Fruit plate", "Cheesecake", "Chocolate cake"],
  },
  american: {
    salads: ["Caesar salad", "Cobb salad", "House green salad", "Coleslaw"],
    appetizers: ["Sliders", "Chicken wings", "Nachos", "Loaded fries"],
    mains: ["Classic burger", "BBQ ribs", "Grilled chicken", "Vegetarian burger"],
    desserts: ["Brownie", "New York cheesecake", "Ice cream", "Cookie platter"],
  },
};

function getMenuProfile(venue) {
  const text = `${venue.displayName || venue.name} ${venue.cuisineType} ${venue.tags?.join(" ")}`.toLowerCase();

  if (text.includes("healthy") || text.includes("cafe")) return menuProfiles.healthy;
  if (text.includes("beer") || text.includes("pub")) return menuProfiles.pub;
  if (text.includes("sky") || text.includes("rooftop") || text.includes("lounge") || text.includes("cocktail")) return menuProfiles.lounge;
  if (text.includes("hotel") || text.includes("marriott") || text.includes("conference")) return menuProfiles.hotel;
  if (text.includes("hard rock") || text.includes("american")) return menuProfiles.american;
  return menuProfiles.armenian;
}

function buildDrinkOptions(venue, eventType, pricePerPerson) {
  const hasBar = venue.amenities.includes("bar");

  if (eventType === "rooftop") {
    return pricePerPerson >= 22000
      ? ["Welcome cocktail", "House wine", "Still/sparkling water", "Coffee or tea"]
      : ["House wine", "Soft drinks", "Water", "Coffee or tea"];
  }

  if (hasBar || pricePerPerson >= 15000) {
    return ["House wine", hasBar ? "Craft beer or cocktail option" : "Local beer option", "Soft drinks", "Water"];
  }

  return ["Homemade lemonade", "Soft drinks", "Water", "Coffee or tea"];
}

function buildSampleMenu(venue, packageItem) {
  const profile = getMenuProfile(venue);
  const pricePerPerson = packageItem.pricePerPerson || packageItem.price || venue.priceFrom;
  const isPremium = pricePerPerson >= 22000;
  const isMidRange = pricePerPerson >= 15000;
  const optionCount = isPremium ? 4 : 3;
  const sections = [
    {
      title: "Salad options",
      options: profile.salads.slice(0, optionCount),
    },
    {
      title: "Appetizers",
      options: profile.appetizers.slice(0, optionCount),
    },
    {
      title: isPremium ? "Hot dishes" : "Hot dish options",
      options: profile.mains.slice(0, optionCount),
    },
    {
      title: "Drinks",
      options: buildDrinkOptions(venue, packageItem.eventType, pricePerPerson),
    },
  ];

  if (isMidRange || packageItem.eventType === "birthdays" || packageItem.eventType === "family") {
    sections.push({
      title: "Dessert",
      options: packageItem.eventType === "birthdays"
        ? ["Cake service", ...profile.desserts.slice(0, 3)]
        : profile.desserts.slice(0, optionCount),
    });
  }

  if (packageItem.eventType === "corporate") {
    sections.push({
      title: "Business setup",
      options: [
        venue.amenities.includes("projector") ? "Projector setup" : "Presentation corner by request",
        "Still water on tables",
        "Coffee/tea service",
      ],
    });
  }

  if (packageItem.eventType === "birthdays") {
    sections.push({
      title: "Birthday extras",
      options: ["Cake cutting service", "Candles and serving plates", "Music or playlist coordination"],
    });
  }

  return {
    title: `${pricePerPerson.toLocaleString("en-US")} AMD sample menu`,
    courses: isPremium ? "4-course event menu" : isMidRange ? "3-course event menu with drinks" : "Light group menu",
    note: "Approximate demo menu; final dishes are confirmed with the venue.",
    sections,
  };
}

function withSampleMenus(venue, packages) {
  return packages.map((packageItem) => ({
    ...packageItem,
    sampleMenu: buildSampleMenu(venue, packageItem),
  }));
}

function buildMenuPackages(venue) {
  const base = venue.priceFrom;
  const premium = Math.round(base * 1.35 / 1000) * 1000;

  return withSampleMenus(venue, [
    {
      id: "classic",
      name: `${venue.tags?.[0] || "Classic"} Event Menu`,
      price: base,
      eventType: venue.eventTypes?.[0] || "private",
      courses: base >= 20000 ? "4 courses" : "3 courses",
      items: ["Shared starters", "Main dish", "Dessert", "Soft drinks"],
    },
    {
      id: "premium",
      name: "Premium Celebration Menu",
      price: premium,
      eventType: "celebrations",
      courses: "4 courses",
      items: ["Cold starters", "Hot plates", "Main dish", "Dessert", "Wine pairing"],
    },
  ]);
}

function inferEventTypes(venue) {
  const text = `${venue.tags.join(" ")} ${venue.cuisineType} ${venue.description} ${venue.amenities.join(" ")}`.toLowerCase();
  const supported = new Set();

  if (text.includes("corporate") || text.includes("conference") || text.includes("projector") || text.includes("hotel")) {
    supported.add("corporate");
  }
  if (text.includes("birthday") || text.includes("celebration") || text.includes("music") || text.includes("bar")) {
    supported.add("birthdays");
  }
  if (text.includes("celebration") || text.includes("banquet") || text.includes("large") || text.includes("dance") || text.includes("terrace")) {
    supported.add("celebrations");
  }
  if (text.includes("private") || text.includes("quiet") || text.includes("intimate") || text.includes("vip")) {
    supported.add("private");
  }
  if (text.includes("family") || text.includes("armenian") || text.includes("traditional") || text.includes("child")) {
    supported.add("family");
  }
  if (text.includes("rooftop") || text.includes("sky") || text.includes("terrace") || text.includes("city view") || text.includes("panoramic")) {
    supported.add("rooftop");
  }

  if (!supported.size) supported.add("private");
  return [...supported];
}

function enhanceSpace(space) {
  const type = space.type.toLowerCase();
  const amenities = new Set(space.amenities);
  const isPrivate =
    type.includes("private") ||
    type.includes("vip") ||
    amenities.has("private-room") ||
    type.includes("quiet");
  const isSemiPrivate =
    type.includes("semi") ||
    type.includes("group") ||
    type.includes("corner") ||
    type.includes("lounge");
  const isOutdoor =
    type.includes("rooftop") ||
    type.includes("terrace") ||
    type.includes("outdoor") ||
    amenities.has("terrace") ||
    amenities.has("city-view");

  return {
    ...space,
    privacyLevel: isPrivate ? "Private" : isSemiPrivate ? "Semi-private" : "Shared",
    indoorOutdoor: isOutdoor ? "Outdoor" : "Indoor",
  };
}

function buildEventPackages(venue, eventTypes) {
  const base = venue.priceFrom;
  const packages = [];
  const has = (type) => eventTypes.includes(type);
  const packageId = (eventType, suffix) => `${venue.id}-${eventType}-${suffix}`;

  if (has("corporate")) {
    packages.push({
      id: packageId("corporate", "dinner"),
      name: "Corporate Dinner Package",
      eventType: "corporate",
      pricePerPerson: Math.max(base, 18000),
      minGuests: Math.max(20, venue.minGuests),
      maxGuests: venue.maxGuests,
      includes: ["Set menu", "Water", "Service fee", venue.amenities.includes("projector") ? "Projector" : "Audio setup"],
      description: "Designed for team dinners, presentations, trainings, and professional group dining.",
      depositPercent: venue.priceFrom >= 22000 ? 30 : 20,
    });
  }

  if (has("birthdays")) {
    packages.push({
      id: packageId("birthdays", "celebration"),
      name: "Birthday Celebration Package",
      eventType: "birthdays",
      pricePerPerson: Math.max(base, 15000),
      minGuests: Math.max(15, Math.min(venue.minGuests, 25)),
      maxGuests: venue.maxGuests,
      includes: ["Group menu", "Cake service", venue.amenities.includes("music") ? "Music setup" : "Background playlist", "Photo moment"],
      description: "A celebration package with flexible group menu and birthday-friendly service.",
      depositPercent: 20,
    });
  }

  if (has("celebrations")) {
    packages.push({
      id: packageId("celebrations", "reception"),
      name: "Celebration Reception Package",
      eventType: "celebrations",
      pricePerPerson: Math.max(base, 17000),
      minGuests: Math.max(30, venue.minGuests),
      maxGuests: venue.maxGuests,
      includes: ["Festive menu", "Audio setup", "Welcome drinks", venue.amenities.includes("dance") ? "Dance floor" : "Group seating"],
      description: "Built for larger festive events with service timing and entertainment needs in mind.",
      depositPercent: 25,
    });
  }

  if (has("private")) {
    packages.push({
      id: packageId("private", "gathering"),
      name: "Private Gathering Package",
      eventType: "private",
      pricePerPerson: Math.max(base, 12000),
      minGuests: venue.minGuests,
      maxGuests: Math.min(venue.maxGuests, 60),
      includes: ["Private or semi-private space", "Shared appetizers", "Soft drinks", "Dedicated service"],
      description: "Best for small invitation-only dinners and quiet group gatherings.",
      depositPercent: 15,
    });
  }

  if (has("family")) {
    packages.push({
      id: packageId("family", "feast"),
      name: "Family Celebration Package",
      eventType: "family",
      pricePerPerson: Math.max(base, 14000),
      minGuests: Math.max(10, venue.minGuests),
      maxGuests: venue.maxGuests,
      includes: ["Armenian-style shared table", "Child-friendly seating", "Dessert", "Soft drinks"],
      description: "Comfortable group dining for family celebrations with a warm local menu.",
      depositPercent: 20,
    });
  }

  if (has("rooftop")) {
    packages.push({
      id: packageId("rooftop", "evening"),
      name: "Rooftop Evening Package",
      eventType: "rooftop",
      pricePerPerson: Math.max(base, 22000),
      minGuests: Math.max(12, venue.minGuests),
      maxGuests: venue.maxGuests,
      includes: ["Cocktails", "Snacks", "City-view seating", "Evening service"],
      description: "For skyline dinners, cocktail evenings, and rooftop group celebrations.",
      depositPercent: 25,
    });
  }

  return withSampleMenus(
    venue,
    packages.length
      ? packages
      : [
          {
            id: `${venue.id}-private-default`,
            name: "Group Event Package",
            eventType: "private",
            pricePerPerson: base,
            minGuests: venue.minGuests,
            maxGuests: venue.maxGuests,
            includes: ["Set menu", "Group seating", "Soft drinks", "Service fee"],
            description: "A flexible event package for group dining.",
            depositPercent: 20,
          },
        ]
  );
}

function buildMusicOptions(venue) {
  const hasLiveMusic = venue.amenities.includes("music");
  const hasDance = venue.amenities.includes("dance") || venue.amenities.includes("bar");

  return [
    { id: "audio", label: "House audio system", price: 0, available: venue.amenities.includes("audio") },
    { id: "live", label: "Live music", price: 100000, available: hasLiveMusic },
    { id: "dj", label: "DJ setup", price: 90000, available: hasDance },
  ];
}

function defaultAvailability(venue) {
  return {
    status: "available",
    label: "Available",
    nextAvailable: venue.id === "courtyard-marriott" ? "May 27, 2025" : "May 26, 2025",
    busyDates: ["May 31, 2025"],
  };
}

const coordinatesByVenue = {
  dargett: [40.1815, 44.5088],
  "green-bean": [40.1811, 44.5081],
  "forty-four": [40.1894, 44.5166],
  "yerevan-sky": [40.1818, 44.5152],
  kamar: [40.1805, 44.5126],
  ginetun: [40.187, 44.515],
  "hard-rock-yerevan": [40.1793, 44.5112],
  "courtyard-marriott": [40.1798, 44.5137],
  "seven-visions-dvin": [40.176, 44.514],
  sherep: [40.1779, 44.512],
  "tavern-yerevan": [40.179, 44.5128],
};

function buildAvailabilitySlots(venue) {
  const status = venue.availability?.status || "available";
  const may25Status =
    status === "packed" ? "booked" : status === "limited" ? "requested" : "available";

  return [
    { date: "May 25, 2025", startTime: "6:00 PM", endTime: "11:00 PM", status: may25Status },
    { date: "May 26, 2025", startTime: "7:00 PM", endTime: "11:30 PM", status: "available" },
    { date: "May 28, 2025", startTime: "7:00 PM", endTime: "11:00 PM", status: status === "packed" ? "requested" : "available" },
    { date: "May 31, 2025", startTime: "8:00 PM", endTime: "11:30 PM", status: "blocked" },
    { date: "June 7, 2025", startTime: "7:00 PM", endTime: "12:00 AM", status: "available" },
  ];
}

function buildPolicies(venue, packages) {
  const minSpend = Math.min(...venue.spaces.map((space) => space.minSpend));
  const depositPercent = Math.max(...packages.map((item) => item.depositPercent));

  return {
    depositRequired: true,
    depositPercent,
    depositPolicy: `${depositPercent}% deposit after venue approval`,
    cancellationPolicy: "Free changes up to 7 days before the event",
    cakePolicy: venue.eventTypes.includes("birthdays")
      ? "Outside cake allowed with prior notice"
      : "Cake service available by request",
    decorationPolicy: "Light decorations allowed; wall fixtures must be approved",
    musicPolicy: venue.amenities.includes("music")
      ? "Live music or playlist options available"
      : "Background playlist only",
    serviceChargePercent: venue.priceFrom >= 22000 ? 12 : 10,
    minimumSpend: minSpend,
    closingTime: venue.amenities.includes("bar") ? "12:00 AM" : "11:00 PM",
  };
}

export const venues = baseVenues.map((venue) => {
  const eventTypesSupported = inferEventTypes(venue);
  const spaces = venue.spaces.map(enhanceSpace);
  const normalizedAmenities = new Set(venue.amenities);

  if (eventTypesSupported.includes("birthdays")) {
    normalizedAmenities.add("cake");
    normalizedAmenities.add("decor");
  }
  if (eventTypesSupported.includes("private")) normalizedAmenities.add("private-room");
  if (eventTypesSupported.includes("rooftop")) normalizedAmenities.add("terrace");

  const enrichedVenue = {
    ...venue,
    amenities: [...normalizedAmenities],
    eventTypes: eventTypesSupported,
    spaces,
    address: venue.location,
    latitude: coordinatesByVenue[venue.id]?.[0] || 40.18,
    longitude: coordinatesByVenue[venue.id]?.[1] || 44.51,
    gallery: [
      venue.image,
      `${venue.image}-interior`,
      `${venue.image}-table`,
      `${venue.image}-detail`,
    ],
    availability: availabilityByVenue[venue.id] || defaultAvailability(venue),
    responseTime:
      venue.id === "courtyard-marriott"
        ? "Usually replies in 2 hours"
        : "Usually replies within 24 hours",
    loyaltyMultiplier: venue.rating >= 4.8 ? 2 : 1,
    musicOptions: buildMusicOptions({ ...venue, amenities: [...normalizedAmenities] }),
    reviews: reviewByVenue[venue.id] || [
      {
        id: `${venue.id}-review`,
        author: "Terev guest",
        rating: Math.round(venue.rating),
        eventType: venue.tags?.[0] || "Event",
        text: "Clear package details and helpful communication during the request process.",
      },
    ],
  };

  const packages = buildEventPackages(enrichedVenue, eventTypesSupported);
  const policies = buildPolicies(enrichedVenue, packages);

  return {
    ...enrichedVenue,
    packages,
    menuPackages: buildMenuPackages(enrichedVenue),
    availabilitySlots: buildAvailabilitySlots(enrichedVenue),
    policies,
    depositPolicy: policies.depositPolicy,
    cancellationPolicy: policies.cancellationPolicy,
  };
});

export const bookingRequest = {
  venueId: "dargett",
  packageId: "dargett-corporate-dinner",
  eventType: "Corporate Event",
  date: "May 25, 2025",
  time: "7:00 PM",
  guests: 60,
  spaceId: "main-hall",
  budgetRange: "֏15,000 – 20,000",
  menuPackageId: "classic",
  musicOption: "House audio system",
  seatingLayout: "Banquet tables",
  confirmationMethod: "Phone call",
  contactName: "Shushan Gevorgyan",
  email: "shushan@example.com",
  phone: "+374 77 123 456",
  flexibleDate: true,
  specialRequests:
    "We would like a projector setup and vegetarian menu options.",
  availabilityAcknowledged: false,
};

export const loyaltyProfile = {
  tier: "Apricot Gold",
  points: 1240,
  nextRewardAt: 1600,
  benefits: [
    "2x points on selected event spaces",
    "Priority venue replies",
    "Free menu tasting after 1,600 points",
  ],
};

export const filterOptions = {
  districts: ["All", "Kentron", "Arabkir", "Yerevan", "Kentron / Arabkir"],
  guestCapacity: ["Any", "Up to 20", "20–50", "50–100", "100+"],
  priceRanges: [
    "Any",
    "Under ֏10,000",
    "֏10,000 – 15,000",
    "֏15,000 – 20,000",
    "֏20,000+",
  ],
  venueStyles: [
    "Any",
    "Restaurant Hall",
    "Private Room",
    "Rooftop",
    "Conference",
    "Banquet Hall",
    "Cafe",
  ],
};
