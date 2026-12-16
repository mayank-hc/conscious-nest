import { useState } from "react";
import { DISCOVERY_CALL_URL } from "../f1/booking";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/brand-logo";

const pages = [
  { to: "/v2", label: "Home" },
  { to: "/v2/about", label: "About" },
  { to: "/v2/services", label: "Services" },
  { to: "/v2/contact", label: "Contact" },
] satisfies { to: "/v2" | "/v2/about" | "/v2/services" | "/v2/contact"; label: string }[];

export function V2Header({ directBooking = false }: { directBooking?: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname.replace(/\/$/, "") });
  return (
    <header className={pathname === "/v2" ? "v2-header v2-header-home" : "v2-header"}>
      <div className="v2-nav-inner">
        <Link to="/v2" className="v2-brand" onClick={() => setOpen(false)}>
          <BrandLogo />
        </Link>
        <nav className="v2-desktop-nav" aria-label="Main">
          {pages.map((p) => <Link key={p.to} to={p.to} activeOptions={{ exact: true }} aria-current={pathname === p.to ? "page" : undefined}>{p.label}</Link>)}
        </nav>
        <Button asChild className="v2-nav-book">{directBooking ? <a href={DISCOVERY_CALL_URL}>Book a call <ArrowRight /></a> : <Link to="/v2/contact" hash="book">Book a call <ArrowRight /></Link>}</Button>
        <Button className="v2-menu-toggle" variant="ghost" size="icon" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="v2-mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open ? <nav id="v2-mobile-menu" className="v2-mobile-nav" aria-label="Mobile navigation">
        {pages.map((p, i) => <Link key={p.to} to={p.to} activeOptions={{ exact: true }} aria-current={pathname === p.to ? "page" : undefined} onClick={() => setOpen(false)}><span className="v2-nav-number">0{i + 1}</span>{p.label}<ArrowRight aria-hidden="true" /></Link>)}
      </nav> : null}
    </header>
  );
}

export function V2Footer() {
  return <footer className="v2-footer"><div className="wrap">
    <div className="v2-footer-top">
      <Link to="/v2" className="v2-brand"><BrandLogo full light /></Link>
      <nav aria-label="Footer">{pages.map((p) => <Link key={p.to} to={p.to}>{p.label}</Link>)}</nav>
      <a href="mailto:divya@consciousnest.co" className="v2-footer-email">divya@consciousnest.co <ArrowRight aria-hidden="true" /></a>
    </div>
    <div className="v2-footer-bottom"><p>© 2026 Conscious Nest</p><p className="disclaimer">Conscious Parenting &amp; Life Coaching is a coaching modality. I do not diagnose or treat mental health conditions.</p></div>
  </div></footer>;
}
