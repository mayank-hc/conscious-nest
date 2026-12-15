import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "@/routeTree.gen";
import { f1Body as home } from "@/components/f1/index-html";
import { f1Body as about } from "@/components/f1/about-html";
import { f1Body as services } from "@/components/f1/services-html";
import { f1Body as contact } from "@/components/f1/contact-html";

describe("F1 isolated preview", () => {
  it("matches F1 and existing routes independently", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const [path, id] of [["/F1", "/F1/"], ["/F1/about", "/F1/about"], ["/F1/services", "/F1/services"], ["/F1/contact", "/F1/contact"], ["/", "/"], ["/about", "/about"], ["/services", "/services"], ["/contact", "/contact"]] as const) {
      expect(router.matchRoutes(path).at(-1)?.routeId).toBe(id);
    }
  });
  it("keeps internal navigation within F1", () => {
    for (const body of [home, about, services, contact]) {
      const links = [...body.matchAll(/href="(\/[^"]*)"/g)].map((m) => m[1]);
      expect(links.length).toBeGreaterThan(0);
      expect(links.every((href) => href === "/F1" || href?.startsWith("/F1/"))).toBe(true);
    }
  });
});
