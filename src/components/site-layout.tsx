import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Heart, Menu, X } from "lucide-react";
import { CONTACT_EMAIL } from "@/components/site-content";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/programs", label: "Programs" },
  { to: "/contact", label: "Contact" },
] as const;

export function BookButton({ label = "Book a free discovery call", tone = "primary" }: { label?: string; tone?: "primary" | "light" }) {
  const cls =
    tone === "primary"
      ? "bg-primary text-primary-foreground hover:bg-primary-hover"
      : "bg-card text-primary hover:bg-muted";
  return (
    <Link to="/contact" className={`group inline-flex items-center gap-2 rounded-lg px-7 py-4 text-[15px] font-semibold shadow-lg shadow-primary/15 transition-all hover:-translate-y-0.5 ${cls}`}>
      {label}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 font-serif text-2xl font-semibold text-primary">
      <Heart className="size-5 shrink-0 fill-teal text-teal" /> Conscious Nest
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Logo />
        <nav className="hidden items-center gap-8 text-[15px] font-medium md:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }} className="text-foreground hover:text-primary" activeProps={{ className: "text-primary underline underline-offset-8" }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/contact" className="hidden rounded-lg bg-primary px-5 py-2.5 text-[15px] font-semibold text-primary-foreground hover:bg-primary-hover sm:inline-flex">
            Book a call
          </Link>
          <button type="button" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="rounded-lg p-2 text-primary md:hidden">
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border bg-background px-5 py-4 md:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="block py-3 text-base font-medium">
              {n.label}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setOpen(false)} className="mt-3 block rounded-lg bg-primary px-5 py-3 text-center font-semibold text-primary-foreground">
            Book a free call
          </Link>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl font-semibold">Conscious Nest</p>
          <p className="mt-3 text-sm opacity-80">Conscious parenting & personal growth coaching with Divya. Working with families online, worldwide.</p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest opacity-70">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.to}><Link to={n.to} className="hover:underline">{n.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest opacity-70">Say hello</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-3 block text-sm hover:underline">{CONTACT_EMAIL}</a>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15 py-5 text-center text-xs opacity-70">© Conscious Nest. All rights reserved.</div>
    </footer>
  );
}

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-muted">
      <div className="absolute -right-24 -top-24 size-96 rounded-full bg-secondary/60 blur-3xl" />
      <div className="relative mx-auto max-w-4xl px-5 py-16 text-center md:py-24">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-teal">{eyebrow}</p>
        <h1 className="mt-4 text-[38px] md:text-[56px]">{title}</h1>
        {children && <div className="mx-auto mt-5 max-w-2xl text-muted-foreground">{children}</div>}
      </div>
    </section>
  );
}
