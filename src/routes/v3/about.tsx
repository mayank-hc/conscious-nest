import { createFileRoute } from "@tanstack/react-router";
import { Award, Heart, Briefcase, Globe, Sprout, BookOpen, RefreshCw, Link2, HeartHandshake, Sun } from "lucide-react";
import { Mark, useReveal, useLightbox, useVersionBase, versionPath } from "@/components/v3/shell";
import { v3HeadLinks, V3Layout } from "@/components/v3/layout";

export const Route = createFileRoute("/v3/about")({
  head: () => ({
    meta: [
      { title: "About Divya | Conscious Nest" },
      { name: "description", content: "Meet Divya, a certified Conscious Parenting and Life Coach and working mother of two, helping working mothers stay calm, reconnect with their families and rediscover who they are." },
      { property: "og:title", content: "About Divya | Conscious Nest" },
      { property: "og:description", content: "Hi, I'm Divya. I help working mothers stay calm in the chaos and build a home that feels connected and peaceful again." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: v3HeadLinks().links,
  }),
  component: V3About,
});

const facts = [
  { icon: Award, strong: "Certified coach", rest: "Conscious Parenting and Life Coaching" },
  { icon: Heart, strong: "Working mother", rest: "of two children" },
  { icon: Briefcase, strong: "15+ years", rest: "in the corporate world" },
  { icon: Globe, strong: "Lived across", rest: "India, Singapore and Dubai" },
];

const beliefs = [
  { icon: Sprout, title: "Our children are not here to fulfil our expectations.", body: "They are individuals who deserve to be seen, heard and understood." },
  { icon: BookOpen, title: "Our reactions have a story.", body: "The things that trigger us can offer valuable insight into our own experiences, beliefs and unmet needs." },
  { icon: RefreshCw, title: "Patterns that remain unexamined can be passed on.", body: "Becoming aware gives us the opportunity to choose what we carry forward and what we leave behind." },
  { icon: Link2, title: "Connection and boundaries belong together.", body: "We can hold limits while respecting our children's emotions and individuality." },
  { icon: HeartHandshake, title: "Repair matters more than perfection.", body: "We will get things wrong. What matters is our willingness to acknowledge, reconnect and do things differently." },
];

export function V3About() {
  const base = useVersionBase();
  const revealRef = useReveal();
  const { setZoom, lightbox } = useLightbox();
  return (
    <V3Layout>
      <main ref={revealRef}>
      {lightbox}

      {/* Hero */}
      <section className="v3-page-hero" aria-labelledby="v3-about-hero-title">
        <div className="wrap v3-page-hero-grid">
          <div>
            <Mark>About Divya</Mark>
            <h1 id="v3-about-hero-title">Hi, I'm Divya.</h1>
            <p className="lead">I help working mothers stay calm in the chaos, reconnect with their kids and partner, rediscover who they are beyond &ldquo;motherhood,&rdquo; and build a home that feels connected and peaceful again.</p>
            <a href={versionPath(base, "/contact#book")} className="btn btn-teal">Book a free discovery call</a>
          </div>
          <button type="button" className="arch" style={{ border: 0, padding: 0, background: "none", cursor: "zoom-in" }} onClick={() => setZoom("/v3/images/baby-floor.jpg")} aria-label="Enlarge photo: Divya playing with her son at home">
            <img src="/v3/images/baby-floor.jpg" alt="Divya playing with her son at home" style={{ objectPosition: "60% 40%" }} fetchPriority="high" />
          </button>
        </div>
      </section>

      {/* But why */}
      <section className="sec" aria-labelledby="v3-why-title">
        <div className="wrap">
          <div className="prose">
            <h2 id="v3-why-title">I was always the one asking, &ldquo;But why?&rdquo;</h2>
            <p className="sub-line">Certified Conscious Parenting and Life Coach. Working mother of two. Lifelong questioner of the things we accept as normal.</p>
            <p>I lost my father when I was six and was raised by my mother. I grew up as an unconventional child in a fairly conventional family, questioning rules, challenging expectations and often wondering why things had to be done a certain way.</p>
            <p>Let's just say I wasn't the easiest teenager to raise. I questioned, challenged and pushed boundaries, often beyond anyone's comprehension!</p>
            <p>Looking back, perhaps I was always searching for the freedom to be myself in a world that had already decided how I should be.</p>
            <p>Life took me across India, Singapore and Dubai. I built a career in the corporate world, spending over 15 years navigating professional responsibilities, ambition, relationships and the many expectations that come with adult life.</p>
            <p className="pull">Then I became a mother.</p>
          </div>
          <div className="v3-facts">
            {facts.map(({ icon: Icon, strong, rest }) => (
              <div key={strong} className="v3-fact" data-reveal>
                <span className="bi" aria-hidden="true"><Icon /></span>
                <p><strong>{strong}</strong>{rest}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Motherhood */}
      <section className="sec bg-sand" aria-labelledby="v3-mother-title">
        <div className="wrap v3-split">
          <button type="button" className="photo" style={{ border: 0, padding: 0, cursor: "zoom-in" }} onClick={() => setZoom("/v3/images/close.jpg")} aria-label="Enlarge photo: Divya holding her baby close">
            <img src="/v3/images/close.jpg" alt="Divya holding her baby close" loading="lazy" style={{ width: "100%", height: 520, objectFit: "cover", objectPosition: "55% 30%", borderRadius: "var(--r-lg)" }} />
          </button>
          <div className="prose">
            <h2 id="v3-mother-title">Motherhood: my unexpected spiritual awakening</h2>
            <p>Motherhood has been one of my greatest teachers and, at times, my greatest mirror.</p>
            <p>It brought me face to face with parts of myself I hadn't quite understood. My triggers, my expectations, my need for control, my fears and the beliefs I had carried for years without ever questioning them.</p>
            <p>Despite being someone who had questioned convention for most of my life, I found myself unconsciously falling back on some of the very patterns I had once challenged. And that made me curious.</p>
            <p className="pull on-paper">How much of the way we parent is actually a conscious choice? How much is simply a reflection of how we were parented?</p>
            <p>I began to realise that while we may consciously promise ourselves not to repeat certain things from our childhood, we can still find ourselves doing exactly that.</p>
          </div>
        </div>
      </section>

      {/* Questioning */}
      <section className="sec bg-teal" aria-labelledby="v3-question-title">
        <div className="wrap v3-split">
          <div className="prose">
            <Mark>Turning the lens inward</Mark>
            <h2 id="v3-question-title">From questioning everything to questioning my own parenting</h2>
            <p>My journey into conscious parenting was not about finding another parenting technique or learning how to get my children to listen.</p>
            <p>It was about turning the lens inward.</p>
            <p>I discovered the work of Dr. Shefali Tsabary, whose approach to Conscious Parenting brings together the wisdom of Eastern philosophy and the insights of Western psychology. It was a meeting of two worlds that felt incredibly familiar to me.</p>
            <p>Having grown up questioning conventional beliefs, and having always been drawn to mindfulness, self-awareness and looking beyond the obvious, I found myself deeply aligned with this way of thinking.</p>
            <p>I began to see my children differently, not as extensions of myself, not as projects to shape or mould, but as individuals with their own personalities, emotions, perspectives and journeys.</p>
          </div>
          <div>
            <p className="big-quote">Parenting isn't simply about raising children. It is also about becoming more aware of the adult we bring into the relationship. It's about raising ourselves too.</p>
            <p style={{ marginTop: 24, fontSize: "1.15rem" }}>And perhaps that is the real awakening.</p>
          </div>
        </div>
      </section>

      {/* Working mother */}
      <section className="sec" aria-labelledby="v3-work-title">
        <div className="wrap v3-split rev">
          <button type="button" className="photo" style={{ border: 0, padding: 0, cursor: "zoom-in" }} onClick={() => setZoom("/v3/images/garden.jpg")} aria-label="Enlarge photo: Divya sitting in a flower-filled courtyard">
            <img src="/v3/images/garden.jpg" alt="Divya sitting in a flower-filled courtyard" loading="lazy" style={{ width: "100%", height: 520, objectFit: "cover", objectPosition: "45% 72%", borderRadius: "var(--r-lg)" }} />
          </button>
          <div className="prose">
            <h2 id="v3-work-title">The working mother behind the coach</h2>
            <p>Before coaching became my calling, I spent over 15 years in the corporate world. I know what it means to build a career while raising a family, managing responsibilities and trying to be present in all the different roles life asks us to play.</p>
            <p>I know the school runs, the work calls, the endless calendars, the competing priorities and the guilt that can follow when you feel you haven't quite done enough at work or at home.</p>
            <p>I also know how easy it is to lose sight of yourself somewhere in the middle of it all. My experience as a working mother informs the way I coach. I understand that parenting doesn't happen in isolation. It happens alongside careers, relationships, family expectations, personal aspirations and the realities of everyday life.</p>
            <p className="pull">I want this work to feel relevant to real parents living real lives.</p>
          </div>
        </div>
      </section>

      {/* Beliefs */}
      <section className="sec bg-sand" aria-labelledby="v3-believe-title">
        <div className="wrap">
          <div className="prose">
            <Mark>My beliefs</Mark>
            <h2 id="v3-believe-title">What I believe about parenting</h2>
            <p>I don't believe there is one perfect way to parent. Nor do I believe that conscious parenting is about being endlessly patient, saying yes to everything or avoiding boundaries.</p>
            <p>I believe it begins with awareness.</p>
          </div>
          <div className="v3-beliefs">
            {beliefs.map(({ icon: Icon, title, body }) => (
              <article key={title} className="belief" data-reveal>
                <span className="bi" aria-hidden="true"><Icon /></span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
            <article className="belief wide" data-reveal>
              <span className="bi" aria-hidden="true"><Sun /></span>
              <h3>Above all</h3>
              <p>Conscious parenting is not about fixing the child. It's about healing the patterns within ourselves that stand in the way of being the kind of parent we actually want to be.</p>
            </article>
          </div>
        </div>
      </section>

      {/* Who I work with */}
      <section className="sec" aria-labelledby="v3-who-title">
        <div className="wrap" style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", gap: 72, alignItems: "start" }}>
          <div>
            <Mark>Who I work with</Mark>
            <h2 id="v3-who-title">Working parents, particularly mothers</h2>
            <p className="pull">Who love their children deeply but sometimes find themselves caught between the parent they want to be and the parent they become in challenging moments.</p>
          </div>
          <div className="prose">
            <p>Perhaps you find yourself reacting more than you would like. Perhaps you are navigating power struggles, emotional outbursts, boundaries, screen time or the changing dynamics of adolescence. Perhaps you are carrying the weight of expectations, guilt or the feeling that somewhere along the way you have lost a part of yourself.</p>
            <p>Through one-to-one coaching, I like to hold a space to pause, reflect and explore what may be happening beneath the surface.</p>
            <p>I am not here to tell you how to parent, prescribe a formula or promise a perfect family life. My role is to support you in finding your own awareness, understanding and way forward.</p>
            <a href={versionPath(base, "/services")} className="btn btn-teal" style={{ marginTop: 26 }}>See how coaching works</a>
          </div>
        </div>
      </section>

      {/* Beyond coaching */}
      <section className="sec bg-sand" aria-labelledby="v3-beyond-title">
        <div className="wrap v3-split">
          <div className="prose">
            <h2 id="v3-beyond-title">Beyond coaching</h2>
            <p>I am a mother of two, a curious mind and a lifelong learner. I enjoy meaningful conversations, thought-provoking books and connecting with people who are open to questioning, learning and seeing things differently.</p>
            <p>I also love creating spaces where parents can come together, share experiences and explore ideas without judgement.</p>
            <p>This is part of what inspired me to bring the <strong>Conscious Parenting Book Club</strong> and <strong>Conscious Circle</strong> to life, because sometimes a conversation, a shared reflection or a different perspective can open a door we didn't know was there.</p>
          </div>
          <button type="button" className="photo" style={{ border: 0, padding: 0, cursor: "zoom-in" }} onClick={() => setZoom("/v3/images/beach-walk.jpg")} aria-label="Enlarge photo: Divya walking on the beach with her family">
            <img src="/v3/images/beach-walk.jpg" alt="Divya walking on the beach with her family" loading="lazy" style={{ width: "100%", height: 520, objectFit: "cover", objectPosition: "50% 55%", borderRadius: "var(--r-lg)" }} />
          </button>
        </div>
      </section>

      {/* Final thought */}
      <section className="v3-band band-water" aria-labelledby="v3-final-title">
        <Mark center><span style={{ color: "var(--sand)" }}>A final thought</span></Mark>
        <h2 id="v3-final-title">There is no manual to parenting. But we are all parenting from one, often an unconscious one.</h2>
        <div className="text">
          <p>The question is whether we continue following the script we inherited, or become conscious enough to let our child write their own.</p>
          <p style={{ marginTop: "1em" }}>I invite you to begin that exploration with me.</p>
          <p className="band-final-serif">Because motherhood is not just about raising children. It is also an invitation to raise ourselves.</p>
        </div>
        <a href={versionPath(base, "/contact#book")} className="btn btn-light">Book a free discovery call</a>
      </section>
    </main>
    </V3Layout>
  );
}
