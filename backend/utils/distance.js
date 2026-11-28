'use strict';

const EARTH_RADIUS_KM = 6371;

/** Great-circle distance between two latitude/longitude points, in kilometres. */
function distanceInKm(lat1, lon1, lat2, lon2) {
  const toRadians = (degrees) => (degrees * Math.PI) / 180;
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * Math.sin(dLon / 2) ** 2;
  // Floating-point rounding can put a just above 1 for antipodal points.
  const boundedA = Math.min(1, Math.max(0, a));
  return EARTH_RADIUS_KM * 2 * Math.atan2(Math.sqrt(boundedA), Math.sqrt(1 - boundedA));
}

module.exports = { distanceInKm };
