import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Check, Leaf, Users, Sparkles } from "lucide-react";
import motherBaby from "@/assets/mother-baby.jpg.asset.json";
import divya from "@/assets/divya-portrait.jpg.asset.json";
import heroHome from "@/assets/mother-son-reading.jpg.asset.json";
import heroTall from "@/assets/mother-son-reading-tall.jpg.asset.json";
import pause from "@/assets/mindful-pause.jpg";
import { BookButton } from "@/components/site-layout";
import { imagine, pillars, soundsLikeYou, struggles } from "@/components/site-content";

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
const firstSteps = [
  { title: "Notice the pause", body: "Create a little space between the trigger and your response." },
  { title: "Understand the pattern", body: "Get curious about what is happening beneath the reaction." },
  { title: "Choose connection", body: "Respond with warmth, clarity and a boundary that holds." },
];

function Index() {
  return (
    <main id="top">
      <section className="relative isolate overflow-hidden bg-deep">
        <img src={heroHome.url} alt="Indian mother and her young son laughing together over a story book on the floor at home" width={1792} height={1008} fetchPriority="high" className="hero-drift absolute inset-0 -z-20 hidden size-full object-cover object-[60%_center] md:block" />
        <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-deep/95 via-deep/80 to-deep/25 md:block" />
        <div className="absolute inset-x-0 bottom-0 -z-10 hidden h-48 bg-gradient-to-t from-foreground/35 to-transparent md:block" />
        <div className="mx-auto max-w-7xl px-5 pb-8 pt-10 md:flex md:min-h-[760px] md:items-center md:px-8 md:pb-36">
          <div className="hero-enter max-w-3xl text-deep-foreground">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-secondary">Conscious parenting coaching with Divya</p>
            <h1 className="font-serif text-[38px] font-semibold uppercase leading-[1.05] tracking-[-0.02em] text-deep-foreground md:text-[56px]">
              Raise connected kids <em className="font-normal normal-case text-secondary">without</em> quitting your career
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-deep-foreground/90">
              Your child isn't the problem. Stress and autopilot are. Find the pause between trigger and reaction, so you can stay calm, close and connected—even on your busiest weeks.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <BookButton label="Book your free discovery call" tone="light" />
              <a href="#sounds-like-you" className="inline-flex items-center gap-2 text-sm font-semibold text-deep-foreground underline-offset-4 hover:underline">Explore the approach <ArrowDown className="size-4" /></a>
            </div>
          </div>
        </div>
        <div className="relative h-[420px] md:hidden">
          <img src={heroTall.url} alt="" width={1104} height={1472} loading="lazy" className="size-full object-cover object-[52%_74%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/5 to-transparent" />
        </div>
      </section>

      <div className="hero-enter relative z-10 mx-auto -mt-14 max-w-6xl px-5 [animation-delay:200ms] md:-mt-20">
        <div className="grid overflow-hidden rounded-xl bg-deep text-deep-foreground shadow-2xl md:grid-cols-3">
          {firstSteps.map((step, i) => (
            <div key={step.title} className="flex gap-5 border-b border-deep-foreground/20 p-7 last:border-b-0 md:border-b-0 md:border-r md:p-8 md:last:border-r-0">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-secondary font-serif text-2xl text-secondary">{i + 1}</span>
              <div>
                <h2 className="font-serif text-2xl text-deep-foreground">{step.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-deep-foreground/80">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <section id="sounds-like-you" className="scroll-mt-20 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto max-w-3xl text-center" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-deep">A space to feel understood</p>
            <h2 className="mt-4 font-serif text-[32px] leading-tight md:text-[42px]">Does this sound like you?</h2>
            <p className="mt-5 text-muted-foreground">The hard moments do not mean you are failing. They are invitations to look a little deeper.</p>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {soundsLikeYou.map((item, i) => (
              <article key={item.title} className="group rounded-xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl" data-reveal data-reveal-delay={String((i % 3) + 1)}>
                <span className="font-serif text-4xl text-secondary">0{i + 1}</span>
                <h3 className="mt-5 font-serif text-2xl leading-snug">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{item.body}</p>
              </article>
            ))}
            <article className="flex flex-col justify-center rounded-xl bg-primary p-8 text-primary-foreground" data-reveal data-reveal-delay="3">
              <p className="font-serif text-3xl italic leading-snug text-primary-foreground">I see you. I understand you. Because I am you.</p>
              <p className="mt-4 text-primary-foreground/80">Navigating this journey too, with my two kids.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-secondary/30 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:grid-cols-[0.9fr_1.1fr] md:px-8">
          <div className="relative" data-reveal>
            <div className="absolute inset-0 -rotate-2 rounded-xl border border-primary/20" />
            <img src={motherBaby.url} alt="Indian mother holding her baby, smiling" width={853} height={1280} loading="lazy" className="relative aspect-[4/5] w-full rounded-xl object-cover shadow-xl" />
          </div>
          <div data-reveal data-reveal-delay="1">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-deep">Same battle. Different day.</p>
            <h2 className="mt-4 font-serif text-[32px] leading-tight md:text-[42px]">What if the next battle ended differently?</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">Shoes not on. Homework not done. Screen still glowing. Then the eye roll, the “no,” the slammed door—and just like that, you snap.</p>
            <blockquote className="my-8 border-l-2 border-primary pl-6 font-serif text-3xl italic leading-snug text-primary">We are not parenting from a blank slate. We are parenting from a blueprint.</blockquote>
            <p className="leading-relaxed text-muted-foreground">Every one of us carries an invisible script, shaped by our childhood, inherited beliefs and cultural expectations we may never have consciously questioned. In that split second, you weren't responding to your child. You were reacting to something much deeper.</p>
          </div>
        </div>
      </section>

      <section className="bg-background py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-end gap-6 md:grid-cols-[1fr_0.65fr]" data-reveal>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-deep">You're not alone</p>
              <h2 className="mt-4 max-w-3xl font-serif text-[32px] leading-tight md:text-[42px]">Parenting is a lot harder than you ever imagined</h2>
            </div>
            <p className="max-w-md text-muted-foreground md:justify-self-end">You're afraid to admit it to yourself. So many mothers feel exactly the same. Naming the hard part is where change begins.</p>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {struggles.map((s, i) => (
              <article key={s.title} className="group bg-card p-7 transition-colors duration-500 hover:bg-secondary/25" data-reveal data-reveal-delay={String((i % 4) + 1)}>
                <span className="font-serif text-4xl text-primary/35 transition-colors group-hover:text-primary">0{i + 1}</span>
                <h3 className="mt-8 font-serif text-2xl leading-snug">{s.title}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground">{s.body}</p>
              </article>
            ))}
            <article className="flex flex-col justify-between bg-primary p-7 text-primary-foreground" data-reveal data-reveal-delay="4">
              <p className="font-serif text-3xl italic leading-snug text-primary-foreground">You don't have to figure it all out on your own.</p>
              <div className="mt-8"><BookButton label="Talk it through with Divya" tone="light" /></div>
            </article>
          </div>
        </div>
      </section>

      <section id="approach" className="relative isolate scroll-mt-20 overflow-hidden bg-deep py-24 text-deep-foreground md:py-32">
        <img src={pause} alt="" width={1024} height={1280} loading="lazy" className="absolute inset-0 -z-20 size-full object-cover object-[70%_center]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-deep via-deep/95 to-deep/60" />
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-4xl" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary">The conscious parenting approach</p>
            <h2 className="mt-5 font-serif text-[32px] leading-tight text-deep-foreground md:text-[42px]">The best gift you can give your child is an <em className="text-secondary">emotionally regulated</em> parent</h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-deep-foreground/90">Your child doesn't need a perfect parent, but a regulated one. Conscious parenting starts with your awareness. When you understand why you react, the reaction loosens its grip.</p>
          </div>
          <div className="mt-12 rounded-xl border border-deep-foreground/20 bg-deep/75 p-7 backdrop-blur-sm md:p-10" data-reveal>
            <h3 className="font-serif text-3xl text-deep-foreground">Imagine being able to:</h3>
            <ul className="mt-7 grid gap-x-10 gap-y-5 md:grid-cols-2">
              {imagine.map((t) => (
                <li key={t} className="flex gap-3 leading-relaxed text-deep-foreground/95"><Check className="mt-1 size-4 shrink-0 text-secondary" /><span>{t}</span></li>
              ))}
            </ul>
            <p className="mt-9 max-w-3xl font-serif text-2xl italic text-deep-foreground">This isn't about becoming a different mother. It's about becoming more conscious of the mother you already are.</p>
          </div>
        </div>
      </section>

      <section id="work" className="scroll-mt-20 py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="mx-auto max-w-3xl text-center" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-deep">Ways to work with me</p>
            <h2 className="mt-4 font-serif text-[32px] leading-tight md:text-[42px]">1:1 Conscious Parenting Coaching</h2>
            <p className="mt-5 text-muted-foreground">Private sessions to understand your triggers, break inherited patterns and rebuild connection at home.</p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {pillars.map((p, i) => {
              const Icon = pillarIcons[i] ?? Leaf;
              return (
                <article key={p.title} className="rounded-xl border border-border bg-card p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl" data-reveal data-reveal-delay={String(i + 1)}>
                  <div className="flex size-12 items-center justify-center rounded-full bg-secondary/50 text-primary"><Icon className="size-5" /></div>
                  <h3 className="mt-7 font-serif text-3xl">{p.title}</h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{p.body}</p>
                </article>
              );
            })}
          </div>
          <div className="mt-11 text-center" data-reveal><Link to="/programs" className="group inline-flex items-center gap-2 rounded-lg bg-secondary px-7 py-4 text-[15px] font-semibold text-foreground transition-colors hover:bg-taupe">Explore programs <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></Link></div>
        </div>
      </section>

      <section id="about" className="scroll-mt-20 bg-secondary/30 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:grid-cols-[0.8fr_1.2fr] md:px-8">
          <div className="relative mx-auto w-full max-w-md" data-reveal>
            <div className="absolute inset-0 rotate-2 rounded-xl bg-secondary" />
            <img src={divya.url} alt="Divya, founder of Conscious Nest" width={1718} height={2576} loading="lazy" className="relative aspect-[3/4] w-full rounded-xl object-cover shadow-xl" />
          </div>
          <div data-reveal data-reveal-delay="1">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-deep">About Divya</p>
            <h2 className="mt-4 font-serif text-[32px] leading-tight md:text-[42px]">I am not here to teach you how to be a perfect parent. I am here to help you become a more conscious one.</h2>
            <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
              <p>I'm Divya, a Certified Conscious Coach Practitioner, a working mother of two and, like you, a parent navigating the beautiful, messy and often unpredictable journey of raising children.</p>
              <p>I've balanced a demanding corporate career with motherhood. I know the work calls, the school runs and the constant mental checklist.</p>
              <p>When we become conscious of the patterns we carry, we create the possibility of a different story for the next generation.</p>
            </div>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 rounded-lg border border-primary px-6 py-3 text-[15px] font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground">Read my story <ArrowRight className="size-4" /></Link>
          </div>
        </div>
      </section>

      <section className="bg-background px-5 py-24 md:px-8 md:py-32">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-xl bg-primary px-7 py-16 text-center text-primary-foreground md:px-16 md:py-20" data-reveal>
          <div className="absolute -right-24 -top-24 size-80 rounded-full border-[48px] border-secondary/15" />
          <div className="absolute -bottom-32 -left-20 size-72 rounded-full border-[40px] border-secondary/10" />
          <p className="relative mx-auto max-w-2xl font-serif text-2xl italic text-primary-foreground/90">Your child learns how to emotionally regulate themselves—by watching you.</p>
          <h2 className="relative mt-6 font-serif text-[32px] leading-tight text-primary-foreground md:text-[42px]">You don't have to figure it all out on your own.</h2>
          <p className="relative mt-5 text-primary-foreground/85">Let's start with a conversation. Book a free 20-minute call.</p>
          <div className="relative mt-9"><BookButton label="Book your free call" tone="light" /></div>
        </div>
      </section>
    </main>
  );
}
