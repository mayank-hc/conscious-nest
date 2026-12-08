import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Mail, Menu, X } from "lucide-react";
import { CONTACT_EMAIL } from "@/components/site-content";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/contact", label: "Contact" },
] as const;

export function BookButton({ label = "Book a free discovery call", tone = "primary" }: { label?: string; tone?: "primary" | "light" }) {
  const cls = tone === "primary"
    ? "bg-primary text-primary-foreground hover:bg-primary-hover"
    : "bg-background text-primary hover:bg-secondary";
  return (
    <Link to="/contact" className={`group inline-flex items-center justify-center gap-2 rounded-lg px-7 py-4 text-[15px] font-semibold shadow-lg transition-all duration-300 hover:-translate-y-0.5 ${cls}`}>
      {label}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

function Logo() {
  return (
    <Link to="/" className="group flex flex-col leading-none" aria-label="Conscious Nest home">
      <span className="font-serif text-[28px] font-semibold tracking-tight text-primary">Conscious Nest</span>
      <span className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">Parenting with awareness</span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <Logo />
        <nav className="hidden items-center gap-9 text-[15px] font-medium md:flex" aria-label="Main navigation">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }} className="relative py-2 text-foreground transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:text-primary hover:after:scale-x-100" activeProps={{ className: "text-primary after:scale-x-100" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/contact" className="hidden rounded-lg bg-primary px-5 py-3 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-hover sm:inline-flex">
            Book a call
          </Link>
          <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)} className="rounded-lg p-2 text-primary transition-colors hover:bg-muted md:hidden">
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-5 py-4 md:hidden" aria-label="Mobile navigation">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block border-b border-border/60 py-3 text-base font-medium last:border-0">
              {n.label}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setOpen(false)} className="mt-4 block rounded-lg bg-primary px-5 py-3 text-center font-semibold text-primary-foreground">
            Book a free call
          </Link>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.3fr_0.7fr_1fr] md:px-8 md:py-20">
        <div data-reveal>
          <p className="font-serif text-3xl font-semibold">Conscious Nest</p>
          <p className="mt-4 max-w-sm leading-relaxed text-background/75">Conscious parenting and personal growth coaching with Divya. Working with families online, worldwide.</p>
        </div>
        <div data-reveal data-reveal-delay="1">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-background/60">Explore</p>
          <ul className="mt-5 space-y-3">
            {nav.map((n) => (
              <li key={n.to}><Link to={n.to} className="text-background/85 transition-colors hover:text-background">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div data-reveal data-reveal-delay="2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-background/60">A gentle first step</p>
          <p className="mt-5 text-background/85">A free 20-minute conversation. No pressure, no obligation.</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-5 flex items-center gap-3 text-background transition-opacity hover:opacity-75"><Mail className="size-5" />{CONTACT_EMAIL}</a>
        </div>
      </div>
      <div className="border-t border-background/15 px-5 py-6 text-center text-xs leading-relaxed tracking-wide text-background/70"><p>Conscious Parenting &amp; Life Coaching is a coaching modality. I do not diagnose or treat mental health conditions.</p><p className="mt-2 text-background/60">© Conscious Nest. All rights reserved.</p></div>
    </footer>
  );
}

export function PageIntro({ eyebrow, title, children, image, imageAlt }: { eyebrow: string; title: string; children?: React.ReactNode; image: string; imageAlt: string }) {
  return (
    <section className="relative isolate min-h-[520px] overflow-hidden bg-deep">
      <img src={image} alt={imageAlt} fetchPriority="high" className="hero-drift absolute inset-0 -z-20 size-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-deep/95 via-deep/80 to-deep/30" />
      <div className="mx-auto flex min-h-[520px] max-w-7xl items-center px-5 py-20 md:px-8">
        <div className="hero-enter max-w-3xl text-deep-foreground">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary">{eyebrow}</p>
          <h1 className="mt-5 max-w-2xl font-serif text-[38px] font-semibold leading-[1.05] text-deep-foreground md:text-[56px]">{title}</h1>
          {children && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-deep-foreground/90">{children}</div>}
        </div>
      </div>
    </section>
  );
}
