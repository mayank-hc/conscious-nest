import { describe, expect, it } from "vitest";
import { DISCOVERY_CALL_URL, withDiscoveryBookingLinks } from "@/components/f1/booking";
import { f1Body as f1Home } from "@/components/f1/index-html";
import { f1Body as f1About } from "@/components/f1/about-html";
import { f1Body as f1Services } from "@/components/f1/services-html";
import { f1Body as f1Contact } from "@/components/f1/contact-html";
import { v2Body as home } from "@/components/v2/index-html";
import { v2Body as about } from "@/components/v2/about-html";
import { v2Body as services } from "@/components/v2/services-html";
import { v2Body as contact } from "@/components/v2/contact-html";

describe("direct discovery booking links", () => {
  it.each([f1Home, f1About, f1Services, f1Contact, home, about, services, contact])("routes every booking action to the official calendar", (body) => {
    const converted = withDiscoveryBookingLinks(body);
    expect(converted).toContain(`href="${DISCOVERY_CALL_URL}"`);
    expect(converted).not.toMatch(/href="(?:__DISCOVERY_CALL_URL__|#book|\/contact#book|\/F1\/contact#book)"/);
  });
  it("keeps regular contact links and other section anchors unchanged", () => {
    const content = '<a href="/contact">Contact</a><a href="/F1/contact">Contact</a><a href="#approach">Learn more</a>';
    expect(withDiscoveryBookingLinks(content)).toBe(content);
  });
});
