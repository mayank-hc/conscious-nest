import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { primaryF1Links, isolatedV2Links } from "@/components/version-navigation";
import { f1Head } from "@/components/f1/f1-page";
import { v2Head } from "@/components/v2/v2-page";
import { f1Body as home } from "@/components/f1/index-html";
import { f1Body as about } from "@/components/f1/about-html";
import { f1Body as services } from "@/components/f1/services-html";
import { f1Body as contact } from "@/components/f1/contact-html";

describe("F1 primary routing and V2 preservation", () => {
  it("matches F1 and existing routes independently", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const [path, id] of [["/F1", "/F1/"], ["/F1/about", "/F1/about"], ["/F1/services", "/F1/services"], ["/F1/contact", "/F1/contact"], ["/", "/"], ["/about", "/about"], ["/services", "/services"], ["/contact", "/contact"], ["/v2", "/v2/"], ["/v2/about", "/v2/about"], ["/v2/services", "/v2/services"], ["/v2/contact", "/v2/contact"]] as const) {
      expect(router.matchRoutes(path).at(-1)?.routeId).toBe(id);
    }
  });
  it("maps approved F1 navigation to primary routes", () => {
    for (const body of [home, about, services, contact]) {
      const links = [...primaryF1Links(body).matchAll(/href="(\/[^"]*)"/g)].map((m) => m[1]);
      expect(links.length).toBeGreaterThan(0);
      expect(links.every((href) => href === "/" || href === "/about" || href === "/services" || href === "/contact")).toBe(true);
    }
  });
  it("keeps V2 navigation inside its alternate paths", () => {
    expect(isolatedV2Links('<a href="/">Home</a><a href="/contact#book">Book</a><a href="#book">Call</a>')).toBe('<a href="/v2">Home</a><a href="/v2/contact#book">Book</a><a href="#book">Call</a>');
  });
  it("makes the F1 primary page indexable and V2 noindex", () => {
    expect(f1Head("Home", "Description", "/").meta).toContainEqual({ name: "robots", content: "index, follow" });
    expect(v2Head("Home", "Description", "/").meta).toContainEqual({ name: "robots", content: "noindex, follow" });
    expect(f1Head("About", "Description", "/about").links).toContainEqual({ rel: "canonical", href: "https://consciousnest.co/about" });
  });
});
