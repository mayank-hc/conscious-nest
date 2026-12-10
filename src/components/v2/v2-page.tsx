import { useEffect, useRef } from "react";

export const v2Links = [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" as const },
  { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Mulish:wght@400;500;600;700&display=swap" },
  { rel: "stylesheet", href: "/v2/css/site.css" },
  { rel: "stylesheet", href: "/v2/css/polish.css" },
];

export function v2Head(title: string, description: string) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: v2Links,
  };
}

const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

const onInput = (e: Event) => {
  if (e.target instanceof HTMLElement) e.target.closest(".field")?.classList.remove("invalid");
};

function wireContactForm(root: HTMLElement) {
  const form = root.querySelector<HTMLFormElement>("#contact-form");
  const thanks = root.querySelector<HTMLElement>("#thanks");
  const nameIn = root.querySelector<HTMLInputElement>("#name");
  const emailIn = root.querySelector<HTMLInputElement>("#email");
  if (!form || !nameIn || !emailIn) return () => {};
  const onSubmit = (e: Event) => {
    e.preventDefault();
    const name = nameIn.value.trim();
    const email = emailIn.value.trim();
    root.querySelector("#f-name")?.classList.toggle("invalid", !name);
    root.querySelector("#f-email")?.classList.toggle("invalid", !emailOk(email));
    if (!name) { nameIn.focus(); return; }
    if (!emailOk(email)) { emailIn.focus(); return; }
    form.style.display = "none";
    if (thanks) { thanks.style.display = "block"; thanks.focus(); }
  };
  form.addEventListener("submit", onSubmit);
  nameIn.addEventListener("input", onInput);
  emailIn.addEventListener("input", onInput);
  return () => {
    form.removeEventListener("submit", onSubmit);
    nameIn.removeEventListener("input", onInput);
    emailIn.removeEventListener("input", onInput);
  };
}

const revealSelector = "section h1, section h2, section .lead, .card, .tile, .quote, .img, .portrait, .btn-teal";

function wireMotion(root: HTMLElement, site: HTMLElement, bar: HTMLElement) {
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

export function V2Page({ style, body, withForm = false }: { style: string; body: string; withForm?: boolean }) {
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
    return wireContactForm(el);
  }, [withForm]);
  return (
    <div className="v2-site" ref={siteRef}>
      <div className="v2-progress" ref={barRef} aria-hidden="true" />
      {style ? <style dangerouslySetInnerHTML={{ __html: style }} /> : null}
      <div ref={ref} dangerouslySetInnerHTML={{ __html: body }} />
    </div>
  );
}
