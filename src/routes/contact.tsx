import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";
import pause from "@/assets/mindful-pause.jpg";
import { PageIntro } from "@/components/site-layout";
import { CONTACT_EMAIL } from "@/components/site-content";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Book a free call | Conscious Nest" },
      { name: "description", content: "Book a free 20-minute discovery call with Divya, or send a message about conscious parenting coaching." },
      { property: "og:title", content: "Contact Conscious Nest" },
      { property: "og:description", content: "Start with a relaxed, no-pressure 20-minute conversation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const field = "mt-1.5 w-full rounded-lg border border-input bg-card px-4 py-3 text-base outline-hidden focus:border-teal focus:ring-2 focus:ring-ring/30";

function Contact() {
  const [sent, setSent] = useState(false);
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => { const v = f.get(k); return typeof v === "string" ? v : ""; };
    const body = `Name: ${get("name")}\nEmail: ${get("email")}\nWhatsApp: ${get("whatsapp")}\nTopic: ${get("topic")}\nChildren's ages: ${get("ages")}\n\n${get("message")}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Conscious Nest enquiry — ${get("topic")}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  return (
    <main>
      <PageIntro eyebrow="Let's talk" title="Let's talk about where you are right now.">
        Whether you're navigating challenges with your children or simply want to understand yourself better, this is a space to begin. You don't need to have all the answers — just bring yourself as you are.
      </PageIntro>

      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <div className="rounded-xl bg-primary p-8 text-primary-foreground">
            <Phone className="size-6" />
            <h2 className="mt-4 text-[30px] text-primary-foreground">Book a free discovery call</h2>
            <p className="mt-3 opacity-90">A relaxed 20-minute conversation, online. Tell me what's going on and we'll see whether coaching is the right fit. No pressure, no obligation.</p>
            <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Free discovery call")}`} className="mt-6 inline-flex rounded-lg bg-card px-6 py-3 text-[15px] font-semibold text-primary hover:bg-muted">Request a call time</a>
          </div>
          <img src={pause} alt="Woman taking a calm pause with a cup of chai" width={1024} height={1280} loading="lazy" className="hidden aspect-[4/3] w-full rounded-xl object-cover md:block" />
          <div className="rounded-xl border border-border bg-card p-6">
            <h4 className="text-xl font-semibold">Other ways to reach me</h4>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-3 flex items-center gap-3 text-primary hover:underline"><Mail className="size-5" />{CONTACT_EMAIL}</a>
            <p className="mt-2 flex items-center gap-3 text-muted-foreground"><MessageCircle className="size-5" />Working with families online, worldwide</p>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-8 shadow-sm">
          <h2 className="text-[32px] md:text-[42px]">Prefer to write?</h2>
          <p className="mt-2 text-muted-foreground">Share as much or as little as you feel comfortable with, and I'll get back to you.</p>
          {sent ? (
            <p role="status" className="mt-8 rounded-lg bg-muted p-6">Thank you for reaching out. Taking the first step is often the hardest part. Your email app should have opened with your message — just press send.</p>
          ) : (
            <form onSubmit={onSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-medium">Name*<input name="name" required className={field} /></label>
              <label className="text-sm font-medium">Email address*<input name="email" type="email" required className={field} /></label>
              <label className="text-sm font-medium">WhatsApp number (optional)<input name="whatsapp" type="tel" className={field} /></label>
              <label className="text-sm font-medium">Ages of your children (optional)<input name="ages" className={field} /></label>
              <label className="text-sm font-medium sm:col-span-2">What would you like to connect about?
                <select name="topic" className={field} defaultValue="1:1 Conscious Parenting Coaching">
                  <option>1:1 Conscious Parenting Coaching</option>
                  <option>I have a question</option>
                  <option>I'm not quite sure yet</option>
                </select>
              </label>
              <label className="text-sm font-medium sm:col-span-2">What's on your mind?<textarea name="message" rows={5} className={field} /></label>
              <button type="submit" className="rounded-lg bg-primary px-7 py-4 text-[15px] font-semibold text-primary-foreground hover:bg-primary-hover sm:col-span-2 sm:justify-self-start">Send message</button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
