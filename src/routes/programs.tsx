import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, Check, Leaf, Sparkles, Users } from "lucide-react";
import connection from "@/assets/mother-daughter-connection.jpg";
import { BookButton } from "@/components/site-layout";
import { pillars } from "@/components/site-content";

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

function Programs() {
  return (
    <main>
      <section className="relative">
        <img src={connection} alt="Mother talking gently with her daughter" width={1280} height={896} fetchPriority="high" className="absolute inset-0 size-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-r from-foreground/85 via-foreground/60 to-foreground/20" />
        <div className="relative mx-auto max-w-6xl px-5 pb-40 pt-24 text-background md:pb-48 md:pt-32">
          <p className="text-sm font-medium uppercase tracking-[0.2em]">Ways to work with me</p>
          <h1 className="mt-4 max-w-2xl font-serif text-[40px] font-semibold uppercase leading-tight tracking-wide text-background md:text-[60px]">Grow together, thrive together</h1>
          <p className="mt-5 max-w-xl text-lg">A mindful space to nurture meaningful connection, confidence and family growth — online, wherever you are.</p>
          <div className="mt-8"><BookButton label="Book a free discovery call" tone="light" /></div>
        </div>
      </section>
      <div className="relative mx-auto -mt-24 max-w-5xl px-5">
        <div className="grid gap-6 rounded-2xl bg-deep p-8 text-deep-foreground shadow-2xl md:grid-cols-3">
          {["1:1 coaching", "Book Club", "Conscious Circle"].map((t, i) => (
            <div key={t} className="flex items-center gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-deep-foreground font-serif text-lg">{i + 1}</span>
              <span className="font-serif text-xl">{t}</span>
            </div>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-teal">Signature program</p>
            <h2 className="mt-3 text-[32px] md:text-[42px]">1:1 Conscious Parenting Coaching</h2>
            <p className="mt-5 text-muted-foreground">Private sessions to understand your triggers, break inherited patterns and rebuild connection at home. I'm not here to prescribe a formula — I hold a space for you to pause, reflect and find your own way forward.</p>
            <ul className="mt-7 space-y-3">
              {youGet.map((t) => (
                <li key={t} className="flex gap-3"><Check className="mt-1 size-5 shrink-0 text-teal" />{t}</li>
              ))}
            </ul>
            <div className="mt-9"><BookButton label="Start with a free call" /></div>
          </div>
          <img src={connection} alt="Mother talking gently with her daughter" width={1280} height={896} loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl" />
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => {
            const Icon = icons[i] ?? Leaf;
            return (
              <div key={p.title} className="rounded-xl border border-border bg-card p-8">
                <div className="flex size-12 items-center justify-center rounded-full bg-secondary text-primary"><Icon className="size-5" /></div>
                <h4 className="mt-5 text-[22px] font-semibold">{p.title}</h4>
                <p className="mt-2 text-muted-foreground">{p.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-muted py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center text-[32px] md:text-[42px]">Community spaces</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">Sometimes a conversation, a shared reflection or a different perspective can open a door we didn't know was there.</p>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl bg-card p-8 shadow-sm">
              <BookOpen className="size-7 text-teal" />
              <h3 className="mt-4 text-[26px] md:text-[30px]">Conscious Parenting Book Club</h3>
              <p className="mt-3 text-muted-foreground">Read and reflect together on books that challenge how we think about parenting, childhood and ourselves.</p>
            </div>
            <div className="rounded-xl bg-card p-8 shadow-sm">
              <Users className="size-7 text-teal" />
              <h3 className="mt-4 text-[26px] md:text-[30px]">Conscious Circle</h3>
              <p className="mt-3 text-muted-foreground">A gathering where parents come together to share experiences and explore ideas without judgement.</p>
            </div>
          </div>
          <div className="mt-10 text-center"><BookButton label="Ask about the next session" /></div>
        </div>
      </section>
    </main>
  );
}
