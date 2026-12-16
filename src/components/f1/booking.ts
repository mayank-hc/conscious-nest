export const DISCOVERY_CALL_URL = "https://links.consciousnest.co/widget/bookings/discovery-call-divya";

/** Resolve booking actions without changing ordinary Contact or section links. */
export function withDiscoveryBookingLinks(body: string) {
  return body.replace(/href="(?:__DISCOVERY_CALL_URL__|#book|\/contact#book|\/F1\/contact#book)"/g, `href="${DISCOVERY_CALL_URL}"`);
}
