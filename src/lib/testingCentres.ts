import { resolveCityCentroid } from './cityCentroids';

export type TestingCentre = {
  id: string;
  name: string;
  city: string;
  country: string;
  address: string | null;
  phone: string | null;
  website: string | null;
  source_url: string;
  last_verified_at: string;
};

export function isCentreFresh(lastVerifiedAt: string, now = Date.now()): boolean {
  const checked = Date.parse(lastVerifiedAt);
  if (Number.isNaN(checked)) return false;
  const cutoff = new Date(now);
  cutoff.setMonth(cutoff.getMonth() - 12);
  return checked >= cutoff.getTime();
}

function kmBetween(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/** City-to-city kilometres from the existing centroids. Not a street distance. */
export function cityDistanceKm(fromCity: string | null | undefined, toCity: string | null | undefined): number | null {
  const origin = resolveCityCentroid(fromCity);
  const target = resolveCityCentroid(toCity);
  if (!origin || !target) return null;
  return Math.round(kmBetween(origin.approxLat, origin.approxLng, target.approxLat, target.approxLng));
}

export function sortCentresByCity(centres: TestingCentre[], viewerCity: string | null | undefined): TestingCentre[] {
  const origin = resolveCityCentroid(viewerCity);
  return [...centres].sort((a, b) => {
    if (!origin) return a.name.localeCompare(b.name);
    const aCity = resolveCityCentroid(a.city);
    const bCity = resolveCityCentroid(b.city);
    const aKm = aCity ? kmBetween(origin.approxLat, origin.approxLng, aCity.approxLat, aCity.approxLng) : 1e9;
    const bKm = bCity ? kmBetween(origin.approxLat, origin.approxLng, bCity.approxLat, bCity.approxLng) : 1e9;
    if (aKm !== bKm) return aKm - bKm;
    return a.name.localeCompare(b.name);
  });
}

export function centreMatchesQuery(centre: TestingCentre, query: string): boolean {
  const needle = query.trim().toLowerCase();
  if (!needle) return true;
  return [centre.name, centre.city, centre.address, centre.country]
    .filter(Boolean)
    .some((value) => String(value).toLowerCase().includes(needle));
}

export function formatLastChecked(isoDate: string): string {
  const parsed = Date.parse(isoDate);
  if (Number.isNaN(parsed)) return 'Last checked date unavailable';
  const formatted = new Date(parsed).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  return `Last checked ${formatted}`;
}
