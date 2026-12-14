import { createFileRoute } from "@tanstack/react-router";
import { Check, Quote } from "lucide-react";
import connection from "@/assets/mother-daughter-connection.jpg";
import pause from "@/assets/mindful-pause.jpg";
import { BookButton } from "@/components/site-layout";
import { coachingFor, coachingSteps } from "@/components/site-content";

export const Route = createFileRoute("/v1/services")({
  head: () => ({
    meta: [
      { title: "Services — Conscious Parenting Coach for Working Mothers | Conscious Nest" },
      { name: "description", content: "1:1 conscious parenting coaching with Divya: a personalised space to pause, reflect and explore what lies beneath your parenting patterns." },
      { property: "og:title", content: "Conscious Parenting Coach for Working Mothers — Conscious Nest" },
      { property: "og:description", content: "Not to become a perfect parent, but to become a more conscious one." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <main>
      <section className="relative isolate min-h-[680px] overflow-hidden bg-deep">
        <img src={connection} alt="Indian mother talking gently with her daughter" width={1280} height={896} fetchPriority="high" className="hero-drift absolute inset-0 -z-20 size-full object-cover object-[62%_center]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-deep/95 via-deep/85 to-deep/30" />
        <div className="mx-auto flex min-h-[680px] max-w-7xl items-center px-5 py-20 md:px-8">
          <div className="hero-enter max-w-3xl text-deep-foreground">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary">1:1 Conscious Parenting Coaching</p>
            <h1 className="mt-5 font-serif text-[38px] font-semibold uppercase leading-[1.05] tracking-tight text-deep-foreground md:text-[56px]">Conscious parenting coach for working mothers</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-deep-foreground/90">This is a personalised space for you to pause, reflect and explore what lies beneath your parenting patterns. Together, we look at the beliefs, experiences, emotional patterns and expectations that shape the way you parent.</p>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-deep-foreground/90">Because when you become more aware of your own invisible script, you have the opportunity to choose a different one.</p>
            <p className="mt-6 max-w-2xl border-l-2 border-secondary pl-5 font-serif text-2xl font-semibold italic text-secondary md:text-3xl">Not to become a perfect parent, but to become a more conscious one.</p>
            <div className="mt-9"><BookButton label="Book a free discovery call" tone="light" /></div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="grid items-start gap-14 md:grid-cols-[1.1fr_0.9fr]">
          <div data-reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-deep">Is this for you?</p>
            <h2 className="mt-4 font-serif text-[32px] leading-tight md:text-[42px]">This coaching may be for you if:</h2>
            <ul className="mt-8 space-y-4">
              {coachingFor.map((t) => (
                <li key={t} className="flex gap-4 rounded-lg border border-border bg-card p-4 text-[17px] leading-relaxed"><Check className="mt-1 size-5 shrink-0 text-primary" /><span>{t}</span></li>
              ))}
            </ul>
          </div>
          <div className="relative md:sticky md:top-28" data-reveal data-reveal-delay="1">
            <div className="absolute inset-0 rotate-2 rounded-xl bg-secondary/50" />
            <img src={pause} alt="Indian mother taking a calm pause with a cup of chai" width={1024} height={1280} loading="lazy" className="relative aspect-[4/5] w-full rounded-xl object-cover shadow-xl" />
          </div>
        </div>
      </section>

      <section className="bg-deep py-24 text-deep-foreground md:py-32">
        <div className="mx-auto max-w-4xl px-5 text-center md:px-8" data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary">The shift</p>
          <h2 className="mt-4 font-serif text-[32px] leading-tight text-deep-foreground md:text-[42px]">What can begin to change?</h2>
          <p className="mt-7 text-lg leading-relaxed text-deep-foreground/90">Conscious parenting is not an overnight transformation, and it doesn't promise a home without conflict or difficult days.</p>
          <p className="mt-4 text-lg leading-relaxed text-deep-foreground/90">It is about creating a more enjoyable experience of parenting (both for yourself and your child) — one conscious choice at a time.</p>
          <p className="mt-10 font-serif text-2xl italic text-deep-foreground md:text-3xl">The goal isn't to change your child into the child you imagined.</p>
          <p className="mt-3 font-serif text-2xl font-semibold italic text-secondary md:text-3xl">It is to change the way you show up in the relationship, creating space for both of you to grow.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-3xl text-center" data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-deep">The process</p>
          <h2 className="mt-4 font-serif text-[32px] leading-tight md:text-[42px]">How does 1:1 coaching work?</h2>
        </div>
        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {coachingSteps.map((s, i) => (
            <li key={s.title} className="rounded-xl border border-border bg-card p-8 shadow-sm" data-reveal data-reveal-delay={String(i + 1)}>
              <span className="flex size-12 items-center justify-center rounded-full bg-primary font-serif text-2xl text-primary-foreground">{i + 1}</span>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-deep">Step {i + 1}</p>
              <h3 className="mt-2 font-serif text-3xl">{s.title}</h3>
              {s.body.map((b) => <p key={b} className="mt-3 leading-relaxed text-muted-foreground">{b}</p>)}
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-secondary/30 py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-5 md:px-8" data-reveal>
          <Quote className="size-10 text-primary" />
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-deep">My approach</p>
          <h2 className="mt-4 font-serif text-[32px] leading-tight md:text-[42px]">A little about my approach: I believe that every parent carries a story, and that story influences how they parent.</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">My approach to Conscious Parenting is influenced by the work of Dr. Shefali Tsabary and its integration of Eastern philosophical wisdom and Western psychological insights. As a certified Conscious Coaching and Conscious Parenting practitioner, and a working mother of two, I bring both my training and my own lived experience to this work.</p>
          <div className="mt-9"><BookButton label="Book a free discovery call" /></div>
        </div>
      </section>
    </main>
  );
}
