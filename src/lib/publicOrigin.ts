import { Capacitor } from '@capacitor/core';

// Inside the iOS/Android app the page origin is capacitor://localhost or https://localhost,
// which is useless in emails and shared links, so those always point at the public website.
// Local web development keeps localhost so testing stays easy.
const PUBLIC_SITE_ORIGIN = 'https://www.topvolleymanager.com';

export function publicOrigin(): string {
  if (Capacitor.isNativePlatform()) return PUBLIC_SITE_ORIGIN;
  const { hostname, origin } = window.location;
  if (hostname === 'localhost' || hostname === '127.0.0.1') return origin;
  return PUBLIC_SITE_ORIGIN;
}
