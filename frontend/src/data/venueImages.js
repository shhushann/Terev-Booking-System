const imageModules = import.meta.glob(
  "../assets/venues/**/*.{png,jpg,jpeg,webp,avif}",
  {
    eager: true,
    import: "default",
    query: "?url",
  }
);

const galleryIndex = new Map();

const imageIndex = Object.entries(imageModules).reduce((index, [path, url]) => {
  const cleanPath = path.replace("../assets/venues/", "");
  const parts = cleanPath.split("/");
  const filename = parts.at(-1) || "";
  const basename = filename.replace(/\.(png|jpe?g|webp|avif)$/i, "");
  const parent = parts.length > 1 ? parts.at(-2) : "";
  const fullWithoutExtension = cleanPath.replace(/\.(png|jpe?g|webp|avif)$/i, "");

  const keys = [
    basename,
    parent,
    fullWithoutExtension,
    `${parent}-${basename}`,
  ];

  if (["cover", "hero", "main", "card", "1", "01"].includes(normalizeKey(basename))) {
    keys.push(parent);
  }

  keys.forEach((key) => {
    const normalized = normalizeKey(key);
    if (normalized && !index.has(normalized)) {
      index.set(normalized, url);
    }
  });

  const normalizedParent = normalizeKey(parent);
  if (normalizedParent) {
    const currentGallery = galleryIndex.get(normalizedParent) || [];
    currentGallery.push(url);
    galleryIndex.set(normalizedParent, currentGallery);
  }

  return index;
}, new Map());

export function normalizeKey(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getVenueImageUrl(imageKey, venue) {
  const candidates = [
    imageKey,
    imageKey?.replace(/-(interior|table|detail|night|garden|hall|lights|bar)$/i, ""),
    venue?.image,
    venue?.id,
    venue?.displayName,
    venue?.name,
  ];

  for (const candidate of candidates) {
    const url = imageIndex.get(normalizeKey(candidate));
    if (url) return url;
  }

  return "";
}

export function getVenueImageStyle(imageKey, venue) {
  const url = getVenueImageUrl(imageKey, venue);
  return url ? { "--venue-image": `url("${url}")` } : undefined;
}

export function getVenueGalleryUrls(venue, limit = 8) {
  const candidates = [
    venue?.image,
    venue?.id,
    venue?.displayName,
    venue?.name,
  ];

  for (const candidate of candidates) {
    const gallery = galleryIndex.get(normalizeKey(candidate));
    if (gallery?.length) return gallery.slice(0, limit);
  }

  const fallback = getVenueImageUrl(venue?.image, venue);
  return fallback ? [fallback] : [];
}

export function getVenueImageUrlStyle(url) {
  return url ? { "--venue-image": `url("${url}")` } : undefined;
}
