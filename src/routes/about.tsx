import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import divyaSon from "@/assets/divya-with-son.jpg.asset.json";
import divya from "@/assets/divya-portrait.jpg.asset.json";
import { BookButton, PageIntro } from "@/components/site-layout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Divya — Conscious Nest" },
      { name: "description", content: "Meet Divya: certified conscious parenting and life coach, working mother of two, lifelong questioner." },
      { property: "og:title", content: "About Divya — Conscious Nest" },
      { property: "og:description", content: "Why a working mother of two became a conscious parenting coach." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const beliefs = [
  ["Our children are not here to fulfil our expectations.", "They are individuals who deserve to be seen, heard and understood."],
  ["Our reactions have a story.", "The things that trigger us offer insight into our own experiences, beliefs and unmet needs."],
  ["Unexamined patterns can be passed on.", "Becoming aware lets us choose what we carry forward and what we leave behind."],
  ["Connection and boundaries belong together.", "We can hold limits while respecting our children's emotions and individuality."],
  ["Repair matters more than perfection.", "What matters is our willingness to acknowledge, reconnect and do things differently."],
] as const;

function About() {
  return (
    <main>
      <PageIntro eyebrow="About Divya" title="Hi, I'm Divya." image={divyaSon.url} imageAlt="Divya with her son">
        I help working mothers stay calm in the chaos, reconnect with their kids and partner, rediscover who they are beyond motherhood, and build a home that feels connected and peaceful again.
      </PageIntro>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-4xl" data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-teal">My story</p>
          <h2 className="mt-4 font-serif text-[32px] leading-tight md:text-[42px]">I was always the one asking, “But why?”</h2>
          <p className="mt-5 text-teal">Certified Conscious Parenting and Life Coach · Working mother of two · Lifelong questioner</p>
          <div className="mt-8 grid gap-8 text-lg leading-relaxed text-muted-foreground md:grid-cols-2">
            <p>I lost my father when I was six and was raised by my mother. I grew up as an unconventional child in a fairly conventional family—questioning rules, challenging expectations and often wondering why things had to be done a certain way. Let's just say I wasn't the easiest teenager to raise!</p>
            <p>Life took me across India, Singapore and Dubai. I built a career in the corporate world, spending over 15 years navigating professional responsibilities, ambition, relationships and the many expectations of adult life.</p>
          </div>
          <p className="mt-10 border-l-2 border-primary pl-6 font-serif text-4xl italic text-primary">Then I became a mother.</p>
        </div>
      </section>

      <section className="bg-secondary/30 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-start gap-14 px-5 md:grid-cols-[0.8fr_1.2fr] md:px-8">
          <div className="relative md:sticky md:top-28" data-reveal>
            <div className="absolute inset-0 -rotate-2 rounded-xl border border-primary/20" />
            <img src={divya.url} alt="Portrait of Divya, founder of Conscious Nest" width={1718} height={2576} loading="lazy" className="relative aspect-[3/4] w-full rounded-xl object-cover shadow-xl" />
          </div>
          <div className="space-y-14">
            <article data-reveal>
              <span className="font-serif text-5xl text-primary/30">01</span>
              <h3 className="mt-3 font-serif text-3xl md:text-4xl">Motherhood: my unexpected spiritual awakening</h3>
              <p className="mt-5 leading-relaxed text-muted-foreground">Motherhood has been one of my greatest teachers and, at times, my greatest mirror. It brought me face to face with my triggers, my expectations, my need for control, my fears and beliefs I had carried for years without questioning them.</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">How much of the way we parent is actually a conscious choice? How much is simply a reflection of how we were parented?</p>
            </article>
            <article data-reveal>
              <span className="font-serif text-5xl text-primary/30">02</span>
              <h3 className="mt-3 font-serif text-3xl md:text-4xl">From questioning everything to questioning my own parenting</h3>
              <p className="mt-5 leading-relaxed text-muted-foreground">My journey was not about finding another technique or getting my children to listen. It was about turning the lens inward. I discovered the work of Dr. Shefali Tsabary, whose Conscious Parenting brings together Eastern philosophy and Western psychology—a meeting of two worlds that felt incredibly familiar.</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">I began to see my children not as extensions of myself or projects to mould, but as individuals with their own journeys. Parenting is also about raising ourselves.</p>
            </article>
            <article data-reveal>
              <span className="font-serif text-5xl text-primary/30">03</span>
              <h3 className="mt-3 font-serif text-3xl md:text-4xl">The working mother behind the coach</h3>
              <p className="mt-5 leading-relaxed text-muted-foreground">I know the school runs, the work calls, the endless calendars and the guilt that follows when you feel you haven't done enough at work or at home. Parenting doesn't happen in isolation—it happens alongside careers, relationships and the realities of everyday life. I want this work to feel relevant to real parents living real lives.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-3xl text-center" data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-teal">What guides my work</p>
          <h2 className="mt-4 font-serif text-[32px] leading-tight md:text-[42px]">What I believe about parenting</h2>
          <p className="mt-5 text-muted-foreground">There is no one perfect way to parent. It begins with awareness.</p>
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {beliefs.map(([t, b], i) => (
            <li key={t} className="rounded-xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg" data-reveal data-reveal-delay={String((i % 3) + 1)}>
              <Check className="size-5 text-teal" />
              <h3 className="mt-5 font-serif text-2xl leading-snug">{t}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{b}</p>
            </li>
          ))}
          <li className="flex items-center rounded-xl bg-secondary/45 p-7" data-reveal data-reveal-delay="3">
            <p className="font-serif text-3xl italic leading-snug text-primary">Awareness creates the space to choose a different response.</p>
          </li>
        </ul>
      </section>

      <section className="bg-primary py-24 text-center text-primary-foreground md:py-28">
        <div className="mx-auto max-w-4xl px-5" data-reveal>
          <p className="font-serif text-3xl font-semibold italic leading-snug text-primary-foreground md:text-5xl">“Motherhood is not just about raising children. It is also an invitation to raise ourselves.”</p>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/85">There is no manual to parenting. But we are all parenting from an unconscious one. I invite you to begin that exploration with me.</p>
          <div className="mt-9"><BookButton tone="light" /></div>
        </div>
      </section>
    </main>
  );
}
