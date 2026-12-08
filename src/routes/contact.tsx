import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Instagram, Mail, MessageCircle, Phone } from "lucide-react";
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

const field = "mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 text-base text-foreground outline-none transition-shadow focus:border-teal focus:ring-2 focus:ring-ring/30";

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
      <PageIntro eyebrow="Let's talk" title="Let's talk about where you are right now, with yourself and your children." image={pause} imageAlt="Indian mother taking a calm pause with a cup of chai">
        <p className="font-serif text-2xl text-deep-foreground">Conscious Nest | Website Sync Test 001</p>
        <p>Whether you're navigating challenges with your children, feeling overwhelmed by the demands of parenting, or simply finding yourself at a point where you want to understand yourself better, this is a space to begin that conversation.</p>
        <p className="mt-4 font-semibold">You don't need to have all the answers. Just bring yourself as you are.</p>
      </PageIntro>

      <section className="bg-background py-20 md:py-24">
        <div className="mx-auto max-w-3xl px-5 text-center md:px-8" data-reveal>
          <p className="font-serif text-3xl leading-snug text-primary md:text-4xl">Sometimes, the first step towards change is simply having a conversation.</p>
          <p className="mt-5 text-lg text-muted-foreground">Whether you are ready to explore 1:1 Conscious Parenting Coaching or simply have a question, I'd love to hear from you.</p>
          <p className="mt-3 text-lg text-muted-foreground">You don't need to have everything figured out before reaching out. You just need to be open to starting a conversation.</p>
        </div>
      </section>

      <section className="bg-secondary/25 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[0.8fr_1.2fr] md:px-8">
          <div className="space-y-6">
            <div className="rounded-xl bg-deep p-8 text-deep-foreground" data-reveal>
              <Phone className="size-7 text-secondary" />
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.25em] text-secondary">Option 1</p>
              <h2 className="mt-2 font-serif text-[32px] text-deep-foreground">Book a free discovery call</h2>
              <p className="mt-4 leading-relaxed text-deep-foreground/90">A relaxed 20-minute conversation, online. Tell me what's going on, and we'll see whether coaching is the right fit. No pressure, no obligation.</p>
              <p className="mt-4 leading-relaxed text-deep-foreground/90">It's an opportunity for us to get to know each other, understand whether my approach resonates with you and see whether working together feels like the right fit.</p>
              <p className="mt-4 font-semibold text-deep-foreground">No pressure. No obligation. Just an honest conversation.</p>
              <div id="calendar" className="mt-7 rounded-lg border border-dashed border-deep-foreground/40 p-5 text-sm text-deep-foreground/85">Online booking calendar coming soon. Until then, send a message and I'll suggest a time.</div>
              <div className="mt-7"><a href="#message" className="inline-flex items-center justify-center rounded-lg bg-background px-7 py-4 text-[15px] font-semibold text-primary shadow-lg transition-all hover:-translate-y-0.5 hover:bg-secondary">Book your free 20-minute call</a></div>
            </div>
            <div className="rounded-xl border border-border bg-card p-7" data-reveal data-reveal-delay="1">
              <h3 className="font-serif text-2xl">Other ways to reach me</h3>
              <a href={`mailto:${CONTACT_EMAIL}`} className="mt-4 flex items-center gap-3 break-all text-primary hover:underline"><Mail className="size-5 shrink-0" />{CONTACT_EMAIL}</a>
              <p className="mt-3 flex items-center gap-3 text-muted-foreground"><MessageCircle className="size-5 shrink-0" />Working with families online, worldwide</p>
              <p className="mt-3 flex items-center gap-3 text-muted-foreground"><Instagram className="size-5 shrink-0" />Instagram coming soon</p>
            </div>
          </div>

          <div id="message" className="scroll-mt-24 rounded-xl border border-border bg-card p-7 shadow-xl md:p-10" data-reveal data-reveal-delay="1">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-deep">Option 2</p>
            <h2 className="mt-4 font-serif text-[32px] leading-tight md:text-[42px]">Prefer to write?</h2>
            <p className="mt-3 text-muted-foreground">You are welcome to send me a message instead. Share as much or as little as you feel comfortable with, and I'll get back to you.</p>
            {sent ? (
              <div role="status" className="mt-8 rounded-xl bg-secondary/30 p-7">
                <p className="font-serif text-3xl text-primary">Thank you for reaching out.</p>
                <p className="mt-3 text-muted-foreground">Taking the first step is often the hardest part. I'll reply within 1–2 working days. Your email app should have opened with your message — just press send.</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
                <label className="text-sm font-medium">Name*<input name="name" autoComplete="name" required className={field} /></label>
                <label className="text-sm font-medium">Email address*<input name="email" type="email" autoComplete="email" required className={field} /></label>
                <label className="text-sm font-medium">WhatsApp number (optional)<input name="whatsapp" type="tel" autoComplete="tel" className={field} /></label>
                <label className="text-sm font-medium">Ages of your children (optional)<input name="ages" className={field} /></label>
                <label className="text-sm font-medium sm:col-span-2">What would you like to connect about?
                  <select name="topic" className={field} defaultValue="1:1 Conscious Parenting Coaching">
                    <option>1:1 Conscious Parenting Coaching</option>
                                        <option>I have a question</option>
                    <option>I'm not quite sure yet</option>
                  </select>
                </label>
                <label className="text-sm font-medium sm:col-span-2">What's on your mind?<textarea name="message" rows={5} className={field} /></label>
                <button type="submit" className="rounded-lg bg-primary px-7 py-4 text-[15px] font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary-hover sm:col-span-2 sm:justify-self-start">Send message</button>
                <p className="text-xs leading-relaxed text-muted-foreground sm:col-span-2">This opens your email app with the message filled in. You can review it before sending.</p>
              </form>
            )}
          </div>
        </div>
      </section>
      <section className="bg-primary px-5 py-20 text-center text-primary-foreground md:py-24">
        <div className="mx-auto max-w-3xl" data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary">A little reminder</p>
          <p className="mt-5 text-lg leading-relaxed text-primary-foreground/90">You don't have to wait until things become difficult to seek support. Sometimes, the desire to understand yourself better and parent more consciously is reason enough to begin.</p>
          <p className="mt-3 text-lg text-primary-foreground/90">I look forward to hearing from you.</p>
          <p className="mt-8 font-serif text-3xl font-semibold italic text-primary-foreground md:text-4xl">Every conscious family starts with one conscious step. I'm glad you're here.</p>
        </div>
      </section>
    </main>
  );
}
