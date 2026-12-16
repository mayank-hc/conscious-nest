import { DISCOVERY_CALL_URL } from "./booking";
import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/brand-logo";

const pages = [
  { to: "/F1", label: "Home" },
  { to: "/F1/about", label: "About" },
  { to: "/F1/services", label: "Services" },
  { to: "/F1/contact", label: "Contact" },
] satisfies { to: "/F1" | "/F1/about" | "/F1/services" | "/F1/contact"; label: string }[];

export function F1Header() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname.replace(/\/$/, "") });
  return (
    <header className={pathname.toLowerCase() === "/f1" ? "v2-header v2-header-home" : "v2-header"}>
      <div className="v2-nav-inner">
        <Link to="/F1" className="v2-brand" onClick={() => setOpen(false)}>
          <BrandLogo />
        </Link>
        <nav className="v2-desktop-nav" aria-label="Main">
          {pages.map((p) => <Link key={p.to} to={p.to} activeOptions={{ exact: true }} aria-current={pathname.toLowerCase() === p.to.toLowerCase() ? "page" : undefined}>{p.label}</Link>)}
        </nav>
        <Button asChild className="v2-nav-book"><a href={DISCOVERY_CALL_URL}>Book a call <ArrowRight /></a></Button>
        <Button className="v2-menu-toggle" variant="ghost" size="icon" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="f1-mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open ? <nav id="f1-mobile-menu" className="v2-mobile-nav" aria-label="Mobile navigation">
        {pages.map((p, i) => <Link key={p.to} to={p.to} activeOptions={{ exact: true }} aria-current={pathname.toLowerCase() === p.to.toLowerCase() ? "page" : undefined} onClick={() => setOpen(false)}><span className="v2-nav-number">0{i + 1}</span>{p.label}<ArrowRight aria-hidden="true" /></Link>)}
      <a href={DISCOVERY_CALL_URL} onClick={() => setOpen(false)}>Book a discovery call <ArrowRight aria-hidden="true" /></a>
      </nav> : null}
    </header>
  );
}

export function F1Footer() {
  return <footer className="v2-footer"><div className="wrap">
    <div className="v2-footer-top">
      <Link to="/F1" className="v2-brand"><BrandLogo full light /></Link>
      <nav aria-label="Footer">{pages.map((p) => <Link key={p.to} to={p.to}>{p.label}</Link>)}</nav>
      <a href="mailto:divya@consciousnest.co" className="v2-footer-email">divya@consciousnest.co <ArrowRight aria-hidden="true" /></a>
    </div>
    <div className="v2-footer-bottom"><p>© 2026 Conscious Nest</p><p className="disclaimer">Conscious Parenting &amp; Life Coaching is a coaching modality. I do not diagnose or treat mental health conditions.</p></div>
  </div></footer>;
}
