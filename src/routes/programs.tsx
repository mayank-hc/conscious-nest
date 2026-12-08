import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Check, Leaf, Sparkles, Users } from "lucide-react";
import connection from "@/assets/mother-daughter-connection.jpg";
import pause from "@/assets/mindful-pause.jpg";
import { BookButton } from "@/components/site-layout";
import { pillars } from "@/components/site-content";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Programs — Conscious Nest" },
      { name: "description", content: "1:1 conscious parenting coaching, the Conscious Parenting Book Club and Conscious Circle with Divya." },
      { property: "og:title", content: "Programs — Conscious Nest" },
      { property: "og:description", content: "Ways to work with Divya: private coaching and community spaces for conscious parents." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Programs,
});

const icons = [Leaf, Sparkles, Users];
const youGet = [
  "Understand your triggers and where they come from",
  "Break inherited patterns instead of repeating them",
  "Hold boundaries with warmth and consistency",
  "Navigate tantrums, teens, screens and power struggles",
  "Get on the same team as your partner",
  "Make space for yourself beyond motherhood",
];
const paths = [
  { title: "Private coaching", body: "A personal space for your patterns, your family and your next step." },
  { title: "Shared reflection", body: "Books and ideas that open up a different way of seeing." },
  { title: "Real community", body: "Honest conversations with parents who understand." },
];

function Programs() {
  return (
    <main>
      <section className="relative isolate min-h-[680px] overflow-hidden bg-deep">
        <img src={connection} alt="Indian mother talking gently with her daughter" width={1280} height={896} fetchPriority="high" className="hero-drift absolute inset-0 -z-20 size-full object-cover object-[62%_center]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-deep/95 via-deep/75 to-deep/20" />
        <div className="mx-auto flex min-h-[680px] max-w-7xl items-center px-5 pb-32 pt-16 md:px-8">
          <div className="hero-enter max-w-3xl text-deep-foreground">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary">Ways to work with me</p>
            <h1 className="mt-5 font-serif text-[38px] font-semibold uppercase leading-[1.05] tracking-tight text-deep-foreground md:text-[56px]">Grow together,<br />thrive together</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-deep-foreground/90">A mindful space to nurture meaningful connection, confidence and family growth—online, wherever you are.</p>
            <div className="mt-9"><BookButton label="Book a free discovery call" tone="light" /></div>
          </div>
        </div>
      </section>

      <div className="hero-enter relative z-10 mx-auto -mt-20 max-w-6xl px-5 [animation-delay:200ms]">
        <div className="grid overflow-hidden rounded-xl bg-deep text-deep-foreground shadow-2xl md:grid-cols-3">
          {paths.map((path, i) => (
            <div key={path.title} className="flex gap-5 border-b border-deep-foreground/20 p-7 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-secondary font-serif text-2xl text-secondary">{i + 1}</span>
              <div><h2 className="font-serif text-2xl text-deep-foreground">{path.title}</h2><p className="mt-1 text-sm leading-relaxed text-deep-foreground/80">{path.body}</p></div>
            </div>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="grid items-center gap-14 md:grid-cols-[1.05fr_0.95fr]">
          <div data-reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-teal">Signature program</p>
            <h2 className="mt-4 font-serif text-[32px] leading-tight md:text-[42px]">1:1 Conscious Parenting Coaching</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">Private sessions to understand your triggers, break inherited patterns and rebuild connection at home. I'm not here to prescribe a formula—I hold a space for you to pause, reflect and find your own way forward.</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {youGet.map((t) => (
                <li key={t} className="flex gap-3 leading-relaxed"><Check className="mt-1 size-4 shrink-0 text-teal" />{t}</li>
              ))}
            </ul>
            <div className="mt-9"><BookButton label="Start with a free call" /></div>
          </div>
          <div className="relative" data-reveal data-reveal-delay="1">
            <div className="absolute inset-0 rotate-2 rounded-xl bg-secondary/50" />
            <img src={pause} alt="Indian mother taking a calm pause with a cup of chai" width={1024} height={1280} loading="lazy" className="relative aspect-[4/5] w-full rounded-xl object-cover shadow-xl" />
          </div>
        </div>

        <div className="mt-24 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => {
            const Icon = icons[i] ?? Leaf;
            return (
              <article key={p.title} className="rounded-xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl" data-reveal data-reveal-delay={String(i + 1)}>
                <div className="flex size-12 items-center justify-center rounded-full bg-secondary/50 text-primary"><Icon className="size-5" /></div>
                <h3 className="mt-6 font-serif text-3xl">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{p.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-secondary/30 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto max-w-3xl text-center" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-teal">Community spaces</p>
            <h2 className="mt-4 font-serif text-[32px] leading-tight md:text-[42px]">You were never meant to do this alone</h2>
            <p className="mt-5 text-muted-foreground">Sometimes a conversation, a shared reflection or a different perspective can open a door we didn't know was there.</p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <article className="rounded-xl bg-card p-8 shadow-sm md:p-10" data-reveal>
              <BookOpen className="size-8 text-teal" />
              <h3 className="mt-5 font-serif text-3xl md:text-4xl">Conscious Parenting Book Club</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">Read and reflect together on books that challenge how we think about parenting, childhood and ourselves.</p>
              <Link to="/contact" className="group mt-7 inline-flex items-center gap-2 font-semibold text-primary">Ask about the Book Club <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></Link>
            </article>
            <article className="rounded-xl bg-deep p-8 text-deep-foreground shadow-sm md:p-10" data-reveal data-reveal-delay="1">
              <Users className="size-8 text-secondary" />
              <h3 className="mt-5 font-serif text-3xl text-deep-foreground md:text-4xl">Conscious Circle</h3>
              <p className="mt-4 leading-relaxed text-deep-foreground/85">A gathering where parents come together to share experiences and explore ideas without judgement.</p>
              <Link to="/contact" className="group mt-7 inline-flex items-center gap-2 font-semibold text-secondary">Ask about the next Circle <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></Link>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-background px-5 py-20 text-center md:py-24">
        <div className="mx-auto max-w-3xl" data-reveal>
          <p className="font-serif text-3xl italic leading-snug text-primary md:text-4xl">Not sure which space is right for you?</p>
          <p className="mt-4 text-muted-foreground">Start with a relaxed conversation. We can work it out together.</p>
          <div className="mt-8"><BookButton label="Let's talk it through" /></div>
        </div>
      </section>
    </main>
  );
}
