import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Check, Leaf, Heart, Users, Sparkles } from "lucide-react";
import motherBaby from "@/assets/mother-baby.jpg.asset.json";
import divya from "@/assets/divya-portrait.jpg.asset.json";
import connection from "@/assets/mother-daughter-connection.jpg";
import pause from "@/assets/mindful-pause.jpg";
import { BOOK_URL, imagine, pillars, soundsLikeYou, struggles } from "@/components/site-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Conscious Nest — Raise connected kids without quitting your career" },
      { name: "description", content: "Conscious parenting coaching with Divya for working mothers. Find the pause between trigger and reaction." },
      { property: "og:title", content: "Conscious Nest — Conscious Parenting Coaching" },
      { property: "og:description", content: "Stay calm, close and connected with your children, even on your busiest weeks." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const pillarIcons = [Leaf, Sparkles, Users];

function BookButton({ label = "Book a free discovery call", tone = "primary" }: { label?: string; tone?: "primary" | "light" }) {
  const cls =
    tone === "primary"
      ? "bg-primary text-primary-foreground hover:bg-primary/90"
      : "bg-deep-foreground text-deep hover:bg-deep-foreground/90";
  return (
    <a href={BOOK_URL} className={`group inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-semibold tracking-wide shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 ${cls}`}>
      {label}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
    </a>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground antialiased">
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <a href="#top" className="flex items-center gap-2 font-serif text-xl font-medium">
            <Heart className="size-5 shrink-0 fill-primary text-primary" /> Conscious Nest
          </a>
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a href="#approach" className="hover:text-foreground">Approach</a>
            <a href="#work" className="hover:text-foreground">Work with me</a>
            <a href="#about" className="hover:text-foreground">About Divya</a>
          </nav>
          <a href={BOOK_URL} className="shrink-0 rounded-full bg-deep px-5 py-2.5 text-sm font-medium text-deep-foreground hover:bg-deep/90">
            Book a call
          </a>
        </div>
      </header>

      <main id="top">
        {/* Opening */}
        <section className="relative overflow-hidden">
          <div className="absolute -right-40 -top-40 size-[34rem] rounded-full bg-accent/50 blur-3xl" />
          <div className="absolute -left-32 bottom-0 size-96 rounded-full bg-secondary/70 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
            <div className="animate-rise">
              <p className="mb-5 inline-flex rounded-full border border-primary/30 bg-card/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-primary">
                Conscious parenting coaching
              </p>
              <h1 className="font-serif text-5xl font-light leading-[1.05] tracking-tight md:text-7xl">
                Raise connected kids <em className="font-normal text-primary">without</em> quitting your career
              </h1>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
                Your child isn't the problem. Stress and autopilot are. Conscious parenting gives you the pause between trigger and reaction — so you can stay calm, close and connected, even on your busiest weeks.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-5">
                <BookButton />
                <a href="#sounds-like-you" className="text-sm font-medium underline-offset-4 hover:underline">Learn more</a>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-md animate-rise [animation-delay:150ms]">
              <div className="absolute -inset-3 rotate-3 rounded-[2.5rem] bg-primary/15" />
              <img src={motherBaby.url} alt="Mother holding her baby, smiling" width={853} height={1280} fetchPriority="high" className="relative aspect-[4/5] w-full rounded-[2.5rem] object-cover shadow-2xl" />
              <div className="absolute -bottom-6 -left-4 max-w-[15rem] rounded-2xl bg-card p-4 shadow-xl md:-left-10">
                <p className="font-serif text-sm italic leading-snug">“Motherhood is already hard. Doing it while working full time is a whole other level.”</p>
              </div>
            </div>
          </div>
        </section>

        {/* Sounds like you */}
        <section id="sounds-like-you" className="scroll-mt-20 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="text-center font-serif text-4xl font-light md:text-5xl">Does this sound like you?</h2>
            <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {soundsLikeYou.map((item, i) => (
                <div key={item.title} className="rounded-3xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:shadow-xl">
                  <span className="font-serif text-3xl text-primary/70">0{i + 1}</span>
                  <h3 className="mt-3 font-serif text-xl">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{item.body}</p>
                </div>
              ))}
              <div className="flex flex-col justify-center rounded-3xl bg-deep p-7 text-deep-foreground">
                <p className="font-serif text-2xl italic leading-snug">I see you. I understand you. Because I am you.</p>
                <p className="mt-3 text-sm opacity-80">Navigating this journey too, with my two kids.</p>
              </div>
            </div>
            <div className="mx-auto mt-14 max-w-2xl text-center">
              <p className="text-lg leading-relaxed text-muted-foreground">
                Let's make parenting less about controlling your child's behaviour and more about understanding what is happening beneath the surface — in them and in you.
              </p>
              <div className="mt-8"><BookButton /></div>
            </div>
          </div>
        </section>

        {/* Daily battle */}
        <section className="bg-muted py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
            <img src={connection} alt="Mother kneeling to talk with her daughter" width={1280} height={896} loading="lazy" className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-xl" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Same battle. Different day.</p>
              <h2 className="mt-4 font-serif text-4xl font-light leading-tight md:text-5xl">What if the next battle ended differently?</h2>
              <p className="mt-6 leading-relaxed text-muted-foreground">
                Shoes not on. Homework not done. Screen still glowing. Then the eye roll, the “no,” the slammed door — and just like that, you snap. In that split second, you weren't responding to your child. You were reacting to something much deeper.
              </p>
              <blockquote className="mt-8 border-l-2 border-primary pl-5 font-serif text-2xl italic leading-snug">
                We are not parenting from a blank slate. We are parenting from a blueprint.
              </blockquote>
              <p className="mt-6 leading-relaxed text-muted-foreground">
                Every one of us carries an invisible script, shaped by our childhood, the way we were parented, inherited beliefs and cultural expectations we may never have consciously questioned.
              </p>
            </div>
          </div>
        </section>

        {/* Struggles */}
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-4xl px-5">
            <h2 className="text-center font-serif text-4xl font-light leading-tight md:text-5xl">
              Parenting is a lot harder than you ever imagined
            </h2>
            <p className="mt-4 text-center text-muted-foreground">You're afraid to admit it to yourself. You're not alone.</p>
            <ul className="mt-14 divide-y divide-border border-y border-border">
              {struggles.map((s) => (
                <li key={s.title} className="grid gap-2 py-6 md:grid-cols-[0.9fr_1.1fr] md:gap-10">
                  <h3 className="font-serif text-xl">{s.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{s.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Approach */}
        <section id="approach" className="scroll-mt-20 bg-deep py-20 text-deep-foreground md:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 md:grid-cols-[0.85fr_1.15fr]">
            <img src={pause} alt="Woman pausing by a window with a cup of tea" width={1024} height={1280} loading="lazy" className="aspect-[4/5] w-full rounded-[2rem] object-cover" />
            <div>
              <h2 className="font-serif text-4xl font-light leading-tight md:text-5xl">
                The best gift you can give your child is an <em className="text-accent">emotionally regulated</em> parent
              </h2>
              <p className="mt-6 leading-relaxed opacity-80">
                Your child doesn't need a perfect parent, but a regulated one. Conscious parenting starts with you — your awareness. It isn't permissive and it isn't about getting everything right. When you understand why you react, the reaction loosens its grip.
              </p>
              <h3 className="mt-10 font-serif text-2xl">Imagine being able to:</h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {imagine.map((t) => (
                  <li key={t} className="flex gap-3 text-sm leading-relaxed">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" /> <span className="opacity-90">{t}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-10 font-serif text-xl italic">
                This isn't about becoming a different mother. It's about becoming more conscious of the mother you already are.
              </p>
            </div>
          </div>
        </section>

        {/* Work with me */}
        <section id="work" className="scroll-mt-20 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-primary">Ways to work with me</p>
            <h2 className="mt-4 text-center font-serif text-4xl font-light md:text-5xl">1:1 Conscious Parenting Coaching</h2>
            <p className="mx-auto mt-5 max-w-xl text-center text-muted-foreground">
              Private sessions to understand your triggers, break inherited patterns and rebuild connection at home.
            </p>
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {pillars.map((p, i) => {
                const Icon = pillarIcons[i] ?? Leaf;
                return (
                  <div key={p.title} className="rounded-3xl bg-secondary/60 p-8">
                    <div className="flex size-12 items-center justify-center rounded-full bg-card text-primary"><Icon className="size-5" /></div>
                    <h3 className="mt-6 font-serif text-2xl">{p.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{p.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-20 bg-muted py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 md:grid-cols-[0.8fr_1.2fr]">
            <div className="relative mx-auto w-full max-w-sm">
              <div className="absolute -inset-3 -rotate-3 rounded-[2rem] bg-secondary" />
              <img src={divya.url} alt="Divya, founder of Conscious Nest" width={1718} height={2576} loading="lazy" className="relative aspect-[3/4] w-full rounded-[2rem] object-cover shadow-xl" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">About Divya</p>
              <h2 className="mt-4 font-serif text-3xl font-light leading-tight md:text-4xl">
                I am not here to teach you how to be a perfect parent. I am here to help you become a more conscious one.
              </h2>
              <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
                <p>I'm Divya, a Certified Conscious Coach Practitioner, a working mother of two and, like you, a parent navigating the beautiful, messy and often unpredictable journey of raising children.</p>
                <p>I've balanced a demanding corporate career with motherhood. I know the work calls, the school runs and the constant mental checklist.</p>
                <p>My work is rooted in one belief: when we become conscious of the patterns we carry, we create the possibility of a different story for the next generation.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Closing call */}
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-5xl px-5">
            <div className="relative overflow-hidden rounded-[2.5rem] bg-primary px-8 py-16 text-center text-primary-foreground md:px-16">
              <div className="absolute -right-20 -top-20 size-72 rounded-full bg-accent/30 blur-2xl" />
              <p className="relative mx-auto max-w-2xl font-serif text-xl italic opacity-90">
                Your child learns how to emotionally regulate themselves — by watching you.
              </p>
              <h2 className="relative mt-6 font-serif text-4xl font-light md:text-5xl">You don't have to figure it all out on your own.</h2>
              <p className="relative mt-4 opacity-90">Let's start with a conversation. Book a free 20-minute call.</p>
              <div className="relative mt-9"><BookButton label="Book your free call" tone="light" /></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-sm text-muted-foreground sm:flex-row">
          <span className="flex items-center gap-2 font-serif text-base text-foreground"><Heart className="size-4 fill-primary text-primary" /> Conscious Nest</span>
          <span>Conscious parenting coaching with Divya</span>
        </div>
      </footer>
    </div>
  );
}
