// Reads the visitor's details that Vercel adds to each request.
import { geolocation, ipAddress } from '@vercel/functions';

export function visitFrom(request, path) {
  const { city, country } = geolocation(request);
  return {
    ip: ipAddress(request) ?? 'unknown',
    city: decode(city),
    country,
    path,
    userAgent: request.headers.get('user-agent') ?? '',
  };
}

/** Test copies of the site on Vercel ("previews") are not counted. */
export function shouldRecord() {
  return !process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production';
}

function decode(value) {
  try {
    return value && decodeURIComponent(value);
  } catch {
    return value;
  }
}
