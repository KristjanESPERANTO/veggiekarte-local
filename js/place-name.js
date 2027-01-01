import { getUserLanguage } from "./i18n.js";

/** Get the place name in the selected application language. */
export function getPlaceName(feature, language = getUserLanguage()) {
  const properties = feature?.properties || {};
  return properties.names?.[language] || properties.name || "Unknown location";
}

/** Get the original OSM name when it differs from the localized display name. */
export function getPlaceOriginalName(feature, language = getUserLanguage()) {
  const originalName = feature?.properties?.name;
  return originalName && originalName !== getPlaceName(feature, language) ? originalName : null;
}
