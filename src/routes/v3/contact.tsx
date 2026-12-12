import { createFileRoute } from "@tanstack/react-router";
import type { FormEvent } from "react";
import { useState } from "react";
import { Mail, MapPin, Instagram } from "lucide-react";
import { Mark, useReveal, CONTACT_EMAIL } from "@/components/v3/shell";
import { v3HeadLinks, V3Layout } from "@/components/v3/layout";

export const Route = createFileRoute("/v3/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Conscious Nest" },
      { name: "description", content: "Book a free 20-minute discovery call with Divya, or send a message. You don't need to have all the answers. Just bring yourself as you are." },
      { property: "og:title", content: "Contact | Conscious Nest" },
      { property: "og:description", content: "Book a free 20-minute discovery call with Divya, or send a message." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: v3HeadLinks().links,
  }),
  component: V3Contact,
});

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function enquiryEmail(data: FormData) {
  const read = (key: string) => { const value = data.get(key); return typeof value === "string" ? value.trim() : ""; };
  const body = `Name: ${read("name")}\nEmail: ${read("email")}\nWhatsApp: ${read("whatsapp")}\nChildren's ages: ${read("ages")}\nTopic: ${read("topic")}\n\n${read("message")}`;
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Conscious Nest enquiry")}&body=${encodeURIComponent(body)}`;
}

function V3Contact() {
  const revealRef = useReveal();
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [prepared, setPrepared] = useState(false);
  const [emailHref, setEmailHref] = useState(`mailto:${CONTACT_EMAIL}`);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (key: string) => { const value = data.get(key); return typeof value === "string" ? value.trim() : ""; };
    const name = read("name");
    const email = read("email");
    const next: { name?: string; email?: string } = {};
    if (!name) next.name = "Enter your name.";
    if (!emailPattern.test(email)) next.email = "Enter a valid email address, like name@example.com.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    const href = enquiryEmail(data);
    setEmailHref(href);
    window.location.href = href;
    setPrepared(true);
  }

  return (
    <V3Layout>
      <main ref={revealRef}>
      {/* Hero */}
      <section className="v3-page-hero solo v3-contact-hero" aria-labelledby="v3-contact-title">
        <div className="wrap v3-page-hero-grid">
          <div>
            <Mark center>Contact</Mark>
            <h1 id="v3-contact-title">Let's talk about where you are right now, with yourself and your children.</h1>
            <p className="lead">Whether you're navigating challenges with your children, feeling overwhelmed by the demands of parenting, or simply finding yourself at a point where you want to understand yourself better, this is a space to begin that conversation.</p>
            <p className="v3-hero-line">You don't need to have all the answers. Just bring yourself as you are.</p>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="v3-options-wrap" id="book" aria-label="Send a message">
        <div className="wrap">
          <div className="v3-option">
            <Mark>Send a message</Mark>
            <h2>Prefer to write?</h2>
            <p>You are welcome to send me a message instead. Share as much or as little as you feel comfortable with, and I'll get back to you.</p>
            <form className="v3-form" onSubmit={submit} noValidate>
              <div className="v3-row2">
                <div className="v3-field">
                  <label htmlFor="v3-name">Name*</label>
                  <input id="v3-name" name="name" type="text" autoComplete="name" required aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? "v3-name-err" : undefined} />
                  {errors.name ? <p className="v3-err" id="v3-name-err">{errors.name}</p> : null}
                </div>
                <div className="v3-field">
                  <label htmlFor="v3-email">Email address*</label>
                  <input id="v3-email" name="email" type="email" autoComplete="email" required aria-invalid={errors.email ? true : undefined} aria-describedby={errors.email ? "v3-email-err" : undefined} />
                  {errors.email ? <p className="v3-err" id="v3-email-err">{errors.email}</p> : null}
                </div>
              </div>
              <div className="v3-row2">
                <div className="v3-field">
                  <label htmlFor="v3-whatsapp">WhatsApp number <span className="opt">(optional)</span></label>
                  <input id="v3-whatsapp" name="whatsapp" type="tel" autoComplete="tel" />
                </div>
                <div className="v3-field">
                  <label htmlFor="v3-ages">Ages of your children <span className="opt">(optional)</span></label>
                  <input id="v3-ages" name="ages" type="text" placeholder="e.g. 3 and 12" />
                </div>
              </div>
              <div className="v3-field">
                <fieldset>
                  <legend>What would you like to connect about?</legend>
                  <div className="v3-chips">
                    <label><input type="radio" name="topic" value="1:1 Conscious Parenting Coaching" /> 1:1 Conscious Parenting Coaching</label>
                    <label><input type="radio" name="topic" value="I have a question" /> I have a question</label>
                    <label><input type="radio" name="topic" value="I'm not quite sure yet" /> I'm not quite sure yet</label>
                  </div>
                </fieldset>
              </div>
              <div className="v3-field">
                <label htmlFor="v3-message">What's on your mind?</label>
                <textarea id="v3-message" name="message" />
              </div>
              <button type="submit" className="btn btn-teal">Send message</button>
            </form>
            {prepared ? (
              <div className="v3-thanks" role="status">
                <p>Thank you for reaching out. Taking the first step is often the hardest part. I'll reply within 1–2 working days.</p>
                <p style={{ marginTop: 12, fontSize: "0.95rem", fontFamily: "var(--sans)", color: "var(--muted)" }}>Your email draft is ready — please send it from your email app. <a href={emailHref}>Open the draft again</a>.</p>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* About the call */}
      <section className="sec" aria-labelledby="v3-first-title">
        <div className="wrap v3-call-intro">
          <div className="v3-call-photo">
            <img src="/v3/images/close.jpg" alt="Divya holding her baby close" loading="lazy" />
          </div>
          <div className="prose">
            <Mark>Your first step</Mark>
            <h2 id="v3-first-title">Sometimes, the first step towards change is simply having a conversation.</h2>
            <p>Whether you are ready to explore 1:1 Conscious Parenting Coaching or simply have a question, I'd love to hear from you.</p>
            <p>You don't need to have everything figured out before reaching out. You just need to be open to starting a conversation.</p>
            <p>It's an opportunity for us to get to know each other, understand whether my approach resonates with you and see whether working together feels like the right fit.</p>
            <p className="pull">No pressure. No obligation. Just an honest conversation.</p>
            <a href="#book" className="btn btn-teal" style={{ marginTop: 28 }}>Book your free 20-minute call</a>
          </div>
        </div>
      </section>

      {/* Reminder + other ways */}
      <section className="sec" style={{ paddingTop: 0 }} aria-labelledby="v3-remind-title">
        <div className="wrap v3-reminder">
          <div className="soft">
            <h2 id="v3-remind-title">A little reminder</h2>
            <p>You don't have to wait until things become difficult to seek support. Sometimes, the desire to understand yourself better and parent more consciously is reason enough to begin.</p>
            <p>I look forward to hearing from you.</p>
          </div>
          <div className="plain">
            <h2>Other ways to reach me</h2>
            <ul className="v3-reach">
              <li><span className="bi" aria-hidden="true"><Mail /></span><span><strong>Email:</strong> <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></span></li>
              <li><span className="bi" aria-hidden="true"><MapPin /></span><span><strong>Based in:</strong> Dubai, working with families online worldwide</span></li>
              <li><span className="bi" aria-hidden="true"><Instagram /></span><span><strong>Instagram:</strong> coming soon</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="sec bg-sand" aria-label="Closing">
        <div className="wrap">
          <p className="v3-closing-line">Every conscious family starts with one conscious step. I'm glad you're here.</p>
        </div>
      </section>
    </main>
    </V3Layout>
  );
}
