import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import divyaSon from "@/assets/divya-with-son.jpg.asset.json";
import divya from "@/assets/divya-portrait.jpg.asset.json";
import { BookButton, PageIntro } from "@/components/site-layout";
import { beliefs } from "@/components/site-content";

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


function About() {
  return (
    <main>
      <PageIntro eyebrow="About Divya" title="Hi, I'm Divya." image={divyaSon.url} imageAlt="Divya with her son">
        I help working mothers stay calm in the chaos, reconnect with their kids and partner, rediscover who they are beyond “motherhood,” and build a home that feels connected and peaceful again.
      </PageIntro>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-4xl" data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-deep">My story</p>
          <h2 className="mt-4 font-serif text-[32px] leading-tight md:text-[42px]">I was always the one asking, “But why?”</h2>
          <p className="mt-5 text-lg font-semibold text-deep">Certified Conscious Parenting and Life Coach. Working mother of two. Lifelong questioner of the things we accept as normal.</p>
          <div className="mt-8 grid gap-6 text-lg leading-relaxed text-muted-foreground md:grid-cols-2">
            <p>Growing up in a conventional family, I was often the unconventional child, the one who questioned rules, challenged expectations and wanted to understand the reason behind the way things were. Why did things have to be done a certain way?</p>
            <p>I lost my father when I was six and was raised by my mother. I grew up as an unconventional child in a fairly conventional family — questioning rules, challenging expectations and often wondering why things had to be done a certain way.</p>
            <p>Let's just say I wasn't the easiest teenager to raise. I questioned, challenged and pushed boundaries, often beyond anyone's comprehension!</p>
            <p>Looking back, perhaps I was always searching for the freedom to be myself in a world that had already decided how I should be.</p>
            <p className="md:col-span-2">Life took me across India, Singapore and Dubai. I built a career in the corporate world, spending over 15 years navigating professional responsibilities, ambition, relationships and the many expectations that come with adult life.</p>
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
              <h3 className="mt-3 font-serif text-3xl font-semibold text-primary md:text-4xl">Motherhood: My unexpected spiritual awakening</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">Motherhood has been one of my greatest teachers and, at times, my greatest mirror.</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">It brought me face to face with parts of myself I hadn't quite understood. My triggers, my expectations, my need for control, my fears and the beliefs I had carried for years without ever questioning them.</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">Despite being someone who had questioned convention for most of my life, I found myself unconsciously falling back on some of the very patterns I had once challenged. And that made me curious.</p>
              <p className="mt-6 border-l-2 border-primary pl-5 font-serif text-2xl font-semibold italic leading-snug text-primary">How much of the way we parent is actually a conscious choice? How much is simply a reflection of how we were parented?</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">I began to realise that while we may consciously promise ourselves not to repeat certain things from our childhood, we can still find ourselves doing exactly that.</p>
            </article>
            <article data-reveal>
              <span className="font-serif text-5xl text-primary/30">02</span>
              <h3 className="mt-3 font-serif text-3xl font-semibold text-primary md:text-4xl">From questioning everything to questioning my own parenting</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">My journey into conscious parenting was not about finding another parenting technique or learning how to get my children to listen.</p>
              <p className="mt-4 font-semibold leading-relaxed text-foreground">It was about turning the lens inward.</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">I discovered the work of Dr. Shefali Tsabary, whose approach to Conscious Parenting brings together the wisdom of Eastern philosophy and the insights of Western psychology. It was a meeting of two worlds that felt incredibly familiar to me.</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">Having grown up questioning conventional beliefs, and having always been drawn to mindfulness, self-awareness and looking beyond the obvious, I found myself deeply aligned with this way of thinking.</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">I began to see my children differently, not as extensions of myself, not as projects to shape or mold, but as individuals with their own personalities, emotions, perspectives and journeys.</p>
              <p className="mt-6 rounded-lg bg-card p-5 font-semibold leading-relaxed text-foreground shadow-sm">I started to understand that parenting isn't simply about raising children. It is also about becoming more aware of the adult we bring into the relationship. It's about raising ourselves too.</p>
              <p className="mt-4 font-serif text-2xl italic text-primary">And perhaps that is the real awakening.</p>
            </article>
            <article data-reveal>
              <span className="font-serif text-5xl text-primary/30">03</span>
              <h3 className="mt-3 font-serif text-3xl font-semibold text-primary md:text-4xl">The working mother behind the coach</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">Before coaching became my calling, I spent over 15 years in the corporate world. I know what it means to build a career while raising a family, managing responsibilities and trying to be present in all the different roles life asks us to play.</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">I know the school runs, the work calls, the endless calendars, the competing priorities and the guilt that can follow when you feel you haven't quite done enough at work or at home.</p>
              <p className="mt-4 leading-relaxed text-muted-foreground">I also know how easy it is to lose sight of yourself somewhere in the middle of it all. My experience as a working mother informs the way I coach. I understand that parenting doesn't happen in isolation. It happens alongside careers, relationships, family expectations, personal aspirations and the realities of everyday life.</p>
              <p className="mt-4 font-semibold leading-relaxed text-foreground">I want this work to feel relevant to real parents living real lives.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-3xl text-center" data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-deep">What guides my work</p>
          <h2 className="mt-4 font-serif text-[32px] leading-tight md:text-[42px]">What I believe about parenting</h2>
          <p className="mt-5 text-muted-foreground">I don't believe there is one perfect way to parent. Nor do I believe that conscious parenting is about being endlessly patient, saying yes to everything or avoiding boundaries.</p>
          <p className="mt-3 font-semibold text-foreground">I believe it begins with awareness. I believe:</p>
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {beliefs.map(([t, b], i) => (
            <li key={t} className="rounded-xl border border-border bg-card p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-lg" data-reveal data-reveal-delay={String((i % 3) + 1)}>
              <Check className="size-5 text-teal" />
              <h3 className="mt-5 font-serif text-2xl font-semibold leading-snug text-primary">{t}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{b}</p>
            </li>
          ))}
          <li className="flex items-center rounded-xl bg-secondary/45 p-7" data-reveal data-reveal-delay="3">
            <p className="font-serif text-2xl italic leading-snug text-primary">Above all, I believe conscious parenting is not about fixing the child. <strong>It's about healing the patterns within ourselves that stand in the way of being the kind of parent we actually want to be.</strong></p>
          </li>
        </ul>
      </section>

      <section className="bg-secondary/30 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 md:grid-cols-2 md:px-8">
          <article className="rounded-xl bg-card p-8 shadow-sm md:p-10" data-reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-deep">Who I work with</p>
            <h2 className="mt-4 font-serif text-[30px] leading-tight md:text-[36px]">Working parents, particularly mothers</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
              <p>I work with working parents, particularly mothers, who love their children deeply but sometimes find themselves caught between <strong className="text-foreground">the parent they want to be and the parent they become in challenging moments.</strong></p>
              <p>Perhaps you find yourself reacting more than you would like. Perhaps you are navigating power struggles, emotional outbursts, boundaries, screen time or the changing dynamics of adolescence. Perhaps you are carrying the weight of expectations, guilt or the feeling that somewhere along the way you have lost a part of yourself.</p>
              <p>Through one-to-one coaching, I like to hold a space to pause, reflect and explore what may be happening beneath the surface.</p>
              <p>I am not here to tell you how to parent, prescribe a formula or promise a perfect family life. My role is to support you in finding your own awareness, understanding and way forward.</p>
            </div>
          </article>
          <article className="rounded-xl bg-deep p-8 text-deep-foreground shadow-sm md:p-10" data-reveal data-reveal-delay="1">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary">Beyond coaching</p>
            <h2 className="mt-4 font-serif text-[30px] leading-tight text-deep-foreground md:text-[36px]">A curious mind and a lifelong learner</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-deep-foreground/90">
              <p>I am a mother of two, a curious mind and a lifelong learner. I enjoy meaningful conversations, thought-provoking books and connecting with people who are open to questioning, learning and seeing things differently.</p>
              <p>I also love creating spaces where parents can come together, share experiences and explore ideas without judgement.</p>
              <p>This is part of what inspired me to bring the <strong className="text-secondary">Conscious Parenting Book Club and Conscious Circle</strong> to life because sometimes a conversation, a shared reflection or a different perspective can open a door we didn't know was there.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-primary py-24 text-center text-primary-foreground md:py-28">
        <div className="mx-auto max-w-4xl px-5" data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary">A final thought</p>
          <p className="mt-6 font-serif text-3xl font-semibold leading-snug text-primary-foreground md:text-4xl">There is no manual to parenting. But we are all parenting from (an unconscious) one.</p>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-primary-foreground/90">The question is whether we continue following the script we inherited, or become conscious enough to let our child write their own.</p>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-primary-foreground/90">I invite you to begin that exploration with me.</p>
          <p className="mx-auto mt-8 max-w-3xl font-serif text-2xl font-semibold italic text-secondary md:text-3xl">Because motherhood is not just about raising children. It is also an invitation to raise ourselves.</p>
          <p className="mt-8 text-primary-foreground/90">Book a complimentary discovery call</p>
          <div className="mt-5"><BookButton tone="light" /></div>
        </div>
      </section>
    </main>
  );
}
