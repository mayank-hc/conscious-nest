import { useEffect, useRef, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Menu, X, ArrowRight, Mail } from "lucide-react";

const pageLabels = [
  { suffix: "", label: "Home" },
  { suffix: "/about", label: "About" },
  { suffix: "/services", label: "Services" },
  { suffix: "/contact", label: "Contact" },
] as const;

export function versionBaseFromPath(pathname: string) {
  const match = pathname.match(/^\/(v[3-6])(?:\/|$)/);
  return match ? `/${match[1]}` : "/v3";
}

export function useVersionBase() {
  return versionBaseFromPath(useCurrentPath());
}

export function versionPath(base: string, suffix: string) {
  return `${base}${suffix}`;
}

export const CONTACT_EMAIL = "divya@consciousnest.co";

export function Lotus({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M16 25c-3-3-4.5-6.5-4.5-10S13.5 8 16 5c2.5 3 4.5 6.5 4.5 10S19 22 16 25z" />
      <path d="M16 25c-4 0-8-2-10-6 2.5-1 5.5-1 8 .5" />
      <path d="M16 25c4 0 8-2 10-6-2.5-1-5.5-1-8 .5" />
      <path d="M7 27h18" />
    </svg>
  );
}

export function Mark({ children, center = false }: { children: ReactNode; center?: boolean }) {
  return (
    <p className={center ? "mark" : "mark"} style={center ? { justifyContent: "center" } : undefined}>
      <Lotus />
      {children}
    </p>
  );
}

function useCurrentPath() {
  return useRouterState({ select: (s) => s.location.pathname.replace(/\/$/, "") });
}

export function V3Header() {
  const [open, setOpen] = useState(false);
  const pathname = useCurrentPath();
  const base = versionBaseFromPath(pathname);
  const pages = pageLabels.map((page) => ({ ...page, to: versionPath(base, page.suffix) }));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="v3-header">
      <div className="v3-header-inner">
        <a href={base} className="v3-logo" onClick={() => setOpen(false)}>
          <Lotus />
          <span>Conscious Nest</span>
        </a>
        <nav className="v3-version-picker" aria-label="Design versions">
          {["v3", "v4", "v5", "v6"].map((version) => (
            <a key={version} href={`/${version}`} aria-current={base === `/${version}` ? "page" : undefined}>{version.toUpperCase()}</a>
          ))}
        </nav>
        <nav className="v3-nav" aria-label="Main">
          {pages.map((p) => (
            <a key={p.to} href={p.to} aria-current={pathname === p.to ? "page" : undefined}>
              {p.label}
            </a>
          ))}
          <a href={versionPath(base, "/contact")} className="btn btn-teal">Book a call</a>
        </nav>
        <button
          type="button"
          className="v3-burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="v3-mobile-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav id="v3-mobile-menu" className={open ? "v3-mobile open" : "v3-mobile"} aria-label="Mobile navigation">
        <ul>
          {pages.map((p) => (
            <li key={p.to}>
              <a href={p.to} aria-current={pathname === p.to ? "page" : undefined} onClick={() => setOpen(false)} tabIndex={open ? undefined : -1}>
                {p.label}
                <ArrowRight aria-hidden="true" />
              </a>
            </li>
          ))}
          <li>
            <a href={versionPath(base, "/contact")} className="btn btn-teal" onClick={() => setOpen(false)} tabIndex={open ? undefined : -1}>
              Book a free call
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export function V3Footer() {
  const base = useVersionBase();
  const pages = pageLabels.map((page) => ({ ...page, to: versionPath(base, page.suffix) }));
  return (
    <footer className="v3-footer">
      <div className="wrap">
        <div className="v3-footer-top">
          <a href={base} className="v3-logo"><Lotus /><span>Conscious Nest</span></a>
          <nav aria-label="Footer">
            <ul className="v3-foot-links">
              {pages.map((p) => (
                <li key={p.to}><a href={p.to}>{p.label}</a></li>
              ))}
            </ul>
          </nav>
          <a href={`mailto:${CONTACT_EMAIL}`} className="v3-footer-email">
            <Mail aria-hidden="true" style={{ width: 18, height: 18 }} />
            {CONTACT_EMAIL}
          </a>
        </div>
        <p className="v3-footer-disclaimer">Conscious Parenting &amp; Life Coaching is a coaching modality. I do not diagnose or treat mental health conditions.</p>
        <p className="v3-footer-copy">&copy; 2026 Conscious Nest</p>
      </div>
    </footer>
  );
}

export function useReveal() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting && e.target instanceof HTMLElement) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((el, i) => {
      el.style.setProperty("--d", `${Math.min(i % 4, 3) * 90}ms`);
      el.classList.add("rv");
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return ref;
}

export function imagePath(name: string) {
  return `/v3/images/${name}`;
}

export function useLightbox() {
  const [zoom, setZoom] = useState<string | null>(null);
  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setZoom(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);
  const lightbox = zoom ? (
    <div className="v3-lightbox" role="dialog" aria-modal="true" aria-label="Enlarged photo">
      <button type="button" className="v3-lightbox-backdrop" aria-label="Close" onClick={() => setZoom(null)} />
      <img src={zoom} alt="Enlarged view" />
      <button type="button" aria-label="Close" onClick={() => setZoom(null)}>&times;</button>
    </div>
  ) : null;
  return { zoom, setZoom, lightbox };
}
