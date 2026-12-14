import { useEffect, useRef, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { email } from "./content";

export const VERSIONS = ["v3", "v4", "v5", "v6"] as const;
export type VersionId = (typeof VERSIONS)[number];

export function versionBaseFromPath(pathname: string): VersionId {
  const match = pathname.match(/^\/(v[3-6])(?:\/|$)/);
  for (const v of VERSIONS) {
    if (v === match?.[1]) return v;
  }
  return "v3";
}

function useCurrentPath() {
  return useRouterState({ select: (s) => s.location.pathname.replace(/\/$/, "") });
}

export function useVersionBase() {
  return versionBaseFromPath(useCurrentPath());
}

export function versionPath(base: string, suffix: string) {
  return `${base}${suffix}`;
}

const pages = [
  { suffix: "", label: "Home" },
  { suffix: "/about", label: "About" },
  { suffix: "/services", label: "Services" },
  { suffix: "/contact", label: "Contact" },
] as const;

export function VersionShell({
  version,
  stylesheet,
  header,
  footer,
  children,
}: {
  version: VersionId;
  stylesheet?: string;
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className={`pv-site pv-${version}`} data-version={version}>
      <link rel="stylesheet" href={stylesheet ?? `/versions/${version}.css`} />
      {header}
      {children}
      {footer}
    </div>
  );
}

export function PreviewHeader({
  version,
  currentPath,
  onNavigate,
  className,
}: {
  version: VersionId;
  currentPath?: string;
  onNavigate?: () => void;
  className?: string;
}) {
  const path = useCurrentPath();
  const activePath = currentPath ?? path;
  const [open, setOpen] = useState(false);
  const pages_ = pages.map((p) => ({ ...p, to: versionPath(`/${version}`, p.suffix) }));
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`pv-header ${className ?? ""}`.trim()}>
      <div className="pv-header-inner">
        <a href={`/${version}`} className="pv-logo" onClick={onNavigate}>
          <span className="pv-lotus" aria-hidden="true">
            <LotusSvg />
          </span>
          <span>Conscious Nest</span>
        </a>
        <nav className="pv-version-picker" aria-label="Design versions">
          {VERSIONS.map((v) => (
            <a key={v} href={`/${v}`} aria-current={version === v ? "page" : undefined}>{v.toUpperCase()}</a>
          ))}
        </nav>
        <nav className="pv-nav" aria-label="Main">
          {pages_.map((p) => (
            <a key={p.to} href={p.to} aria-current={activePath === p.to ? "page" : undefined}>{p.label}</a>
          ))}
        </nav>
        <a href={versionPath(`/${version}`, "/contact#book")} className="pv-cta">Book a call</a>
        <button
          type="button"
          className="pv-burger"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls={`pv-mobile-${version}`}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav id={`pv-mobile-${version}`} className={open ? "pv-mobile open" : "pv-mobile"} aria-label="Mobile navigation">
        <ul>
          {pages_.map((p) => (
            <li key={p.to}>
              <a href={p.to} aria-current={activePath === p.to ? "page" : undefined} onClick={() => { setOpen(false); onNavigate?.(); }} tabIndex={open ? undefined : -1}>
                {p.label}
                <ArrowRight aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <a href={versionPath(`/${version}`, "/contact#book")} className="pv-cta" onClick={() => { setOpen(false); onNavigate?.(); }} tabIndex={open ? undefined : -1}>
          Book a free call
        </a>
      </nav>
    </header>
  );
}

export function PreviewFooter({ version }: { version: VersionId }) {
  const pages_ = pages.map((p) => ({ ...p, to: versionPath(`/${version}`, p.suffix) }));
  return (
    <footer className="pv-footer">
      <div className="pv-footer-inner">
        <a href={`/${version}`} className="pv-logo">
          <span className="pv-lotus" aria-hidden="true"><LotusSvg /></span>
          <span>Conscious Nest</span>
        </a>
        <nav aria-label="Footer">
          <ul className="pv-foot-links">
            {pages_.map((p) => <li key={p.to}><a href={p.to}>{p.label}</a></li>)}
          </ul>
        </nav>
        <a href={`mailto:${email}`} className="pv-footer-email">{email}</a>
      </div>
      <p className="pv-disclaimer">Conscious Parenting &amp; Life Coaching is a coaching modality. I do not diagnose or treat mental health conditions.</p>
      <p className="pv-copy">&copy; 2026 Conscious Nest</p>
    </footer>
  );
}

export function LotusSvg() {
  return (
    <svg viewBox="0 0 32 32" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 25c-3-3-4.5-6.5-4.5-10S13.5 8 16 5c2.5 3 4.5 6.5 4.5 10S19 22 16 25z" />
      <path d="M16 25c-4 0-8-2-10-6 2.5-1 5.5-1 8 .5" />
      <path d="M16 25c4 0 8-2 10-6-2.5-1-5.5-1-8 .5" />
      <path d="M7 27h18" />
    </svg>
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

export function useLightbox() {
  const [zoom, setZoom] = useState<string | null>(null);
  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setZoom(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);
  const lightbox = zoom ? (
    <button type="button" className="pv-lightbox" aria-label="Close enlarged photo" onClick={() => setZoom(null)}>
      <img src={zoom} alt="Enlarged view" />
    </button>
  ) : null;
  return { zoom, setZoom, lightbox };
}

export function versionHead(version: VersionId, _suffix: string, title: string, description: string, ogDescription?: string) {
  const links = [
    { rel: "stylesheet", href: "/versions/base.css" },
    { rel: "stylesheet", href: `/versions/${version}.css` },
  ];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: ogDescription ?? description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links,
  };
}
