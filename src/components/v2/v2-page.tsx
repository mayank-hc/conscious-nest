import { memo, useEffect, useRef, useState, type LinkHTMLAttributes, type RefObject } from "react";
import { createPortal } from "react-dom";
import { V2Header, V2Footer } from "./v2-shell";
import { V2ContactForm } from "./v2-contact";
import { withDiscoveryBookingLinks } from "../f1/booking";
import { canonicalUrl, isolatedV2Links, type PrimaryPath } from "../version-navigation";

export const v2Links: LinkHTMLAttributes<HTMLLinkElement>[] = [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
  { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:wght@400;500;600;700&display=swap" },
  { rel: "stylesheet", href: "/v2/css/site.css" },
  { rel: "stylesheet", href: "/v2/css/polish.css?v=3" },
];

export function v2Head(title: string, description: string, path: PrimaryPath) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "noindex, follow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [...v2Links, { rel: "canonical", href: canonicalUrl(path) }],
  };
}

const revealSelector = "section:not(:first-child) h2, section:not(:first-child) .lead, .card, .tile, .quote, .img:not(.hero-photo), .portrait, .step, .belief";

const zoomSelector = ".collage .a, .collage .b, .portrait, .coaching .img, .blueprint-card .img, .page-hero .arch, .call-photo, .img:not(.hero-photo)";

function wireMotion(root: HTMLElement, site: HTMLElement, bar: HTMLElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  const items = Array.from(root.querySelectorAll<HTMLElement>(revealSelector));
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting && e.target instanceof HTMLElement) { e.target.classList.add("in"); io.unobserve(e.target); }
    }
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  items.forEach((el) => {
    const sibs = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
    el.style.setProperty("--d", `${Math.min(sibs, 5) * 90}ms`);
    el.classList.add("rv");
    io.observe(el);
  });
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.setProperty("--p", String(max > 0 ? window.scrollY / max : 0));
    site.classList.toggle("scrolled", window.scrollY > 20);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); };
}

const V2Markup = memo(function V2Markup({ content, elementRef }: { content: string; elementRef: RefObject<HTMLDivElement | null> }) {
  return <div ref={elementRef} dangerouslySetInnerHTML={{ __html: content }} />;
});

export function V2Page({ style, body, withForm = false, directBooking = false }: { style: string; body: string; withForm?: boolean; directBooking?: boolean }) {
  const content = isolatedV2Links(directBooking ? withDiscoveryBookingLinks(body) : body).replace(/<header[\s\S]*?<\/header>/, "").replace(/<footer>[\s\S]*?<\/footer>/, "")
    .replace(/<form[\s\S]*?<\/form>/, '<div id="v2-form-host"></div>')
    .replace(/<div class="thanks"[\s\S]*?<\/div>/, "");
  const [formHost, setFormHost] = useState<HTMLElement | null>(null);
  const [zoom, setZoom] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const siteRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    const site = siteRef.current;
    const bar = barRef.current;
    if (!el || !site || !bar) return;
    return wireMotion(el, site, bar);
  }, [body]);
  useEffect(() => {
    const el = ref.current;
    if (!el || !withForm) return;
    setFormHost(el.querySelector<HTMLElement>("#v2-form-host"));
  }, [withForm]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const photos = Array.from(el.querySelectorAll<HTMLElement>(zoomSelector));
    photos.forEach((p) => { p.dataset["zoom"] = ""; });
    const onClick = (e: MouseEvent) => {
      const t = e.target instanceof Element ? e.target.closest<HTMLElement>("[data-zoom]") : null;
      if (!t || t.closest("a")) return;
      const m = /url\(["']?([^"')]+)["']?\)/.exec(getComputedStyle(t).backgroundImage);
      if (m?.[1]) setZoom(m[1]);
    };
    el.addEventListener("click", onClick);
    return () => el.removeEventListener("click", onClick);
  }, [body]);
  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setZoom(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);
  return (
    <div className="v2-site" ref={siteRef}>
      <div className="v2-progress" ref={barRef} aria-hidden="true" />
      <V2Header directBooking={directBooking} />
      {style ? <style dangerouslySetInnerHTML={{ __html: style }} /> : null}
      <V2Markup content={content} elementRef={ref} />
      {formHost ? createPortal(<V2ContactForm />, formHost) : null}
      {zoom ? (
        <div className="v2-lightbox" role="dialog" aria-modal="true" aria-label="Photo">
          <button type="button" className="v2-lightbox-backdrop" aria-label="Close" onClick={() => setZoom(null)} />
          <button type="button" aria-label="Close" onClick={() => setZoom(null)}>×</button>
          <img src={zoom} alt="Enlarged view" />
        </div>
      ) : null}
      <V2Footer />
    </div>
  );
}
