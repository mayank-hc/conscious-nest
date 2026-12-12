import { createFileRoute } from "@tanstack/react-router";
import { Sprout, Zap, Scale, Eye, Users, Shield, Home, Clock, Repeat, Compass } from "lucide-react";
import { Mark, useReveal, useVersionBase, versionPath } from "@/components/v3/shell";
import { v3HeadLinks, V3Layout } from "@/components/v3/layout";

export const Route = createFileRoute("/v3/services")({
  head: () => ({
    meta: [
      { title: "1:1 Coaching | Conscious Nest" },
      { name: "description", content: "1:1 Conscious Parenting Coaching for working mothers. A personalised space to pause, reflect and explore what lies beneath your parenting patterns." },
      { property: "og:title", content: "1:1 Coaching | Conscious Nest" },
      { property: "og:description", content: "Not to become a perfect parent, but to become a more conscious one. Book a free discovery call." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: v3HeadLinks().links,
  }),
  component: V3Services,
});

const forYou = [
  { icon: Sprout, parts: [<>You want to <strong>show up as a better parent</strong> for your child.</>] },
  { icon: Zap, parts: [<>You find yourself <strong>snapping, shouting or shutting down</strong>, followed by guilt and regret.</>] },
  { icon: Scale, parts: [<>You feel caught in <strong>power struggles</strong> with your child or teenager.</>] },
  { icon: Eye, parts: [<>You struggle to <strong>understand your child's emotional reactions</strong> or behaviour.</>] },
  { icon: Users, parts: [<>You and your partner have <strong>different approaches</strong> to discipline, boundaries or parenting.</>] },
  { icon: Shield, parts: [<>You find it difficult to <strong>set limits</strong> without feeling guilty or becoming controlling.</>] },
  { icon: Home, parts: [<>You are navigating a <strong>significant family transition</strong>, such as a move, separation, a new sibling or adolescence.</>] },
  { icon: Clock, parts: [<>You feel <strong>overwhelmed by the demands</strong> of work, family and motherhood, and have lost touch with yourself somewhere along the way.</>] },
  { icon: Repeat, parts: [<>You want to <strong>break patterns from your own childhood</strong> rather than unconsciously pass them on.</>] },
  { icon: Compass, parts: [<>You know there must be <strong>another way to parent</strong>, but aren't quite sure what that looks like.</>] },
];

const steps = [
  { title: "Free discovery call", body: ["A complimentary 20-minute conversation to understand what brings you to coaching, what you are hoping to explore and whether we feel like the right fit to work together."] },
  { title: "Your personal coaching journey", body: ["We work through a series of private coaching sessions tailored to your needs, experiences and goals.", "Sessions take place in person or online via Google Meet, giving you the flexibility to participate from wherever you are."] },
  { title: "Reflection and integration", body: ["The work doesn't end when a session does. Through reflection prompts and small practices, you will have opportunities to bring your insights into everyday family life and explore new ways of responding."] },
];

export function V3Services() {
  const base = useVersionBase();
  const revealRef = useReveal();
  return (
    <V3Layout>
      <main ref={revealRef}>
      {/* Hero */}
      <section className="v3-page-hero" aria-labelledby="v3-svc-title">
        <div className="wrap v3-page-hero-grid">
          <div>
            <Mark>1:1 Conscious Parenting Coaching</Mark>
            <h1 id="v3-svc-title">Conscious parenting coach for working mothers</h1>
            <p className="lead">This is a personalised space for you to pause, reflect and explore what lies beneath your parenting patterns. Together, we look at the beliefs, experiences, emotional patterns and expectations that shape the way you parent.</p>
            <p className="lead" style={{ marginTop: 14 }}>Because when you become more aware of your own invisible script, you have the opportunity to choose a different one.</p>
            <p className="v3-hero-line"><span className="ul">Not to become a perfect parent, but to become a more conscious one.</span></p>
            <a href={versionPath(base, "/contact#book")} className="btn btn-teal">Book a free discovery call</a>
          </div>
          <div className="arch">
            <img src="/v3/images/garden.jpg" alt="Divya sitting in a flower-filled courtyard" fetchPriority="high" style={{ objectPosition: "45% 72%" }} />
          </div>
        </div>
      </section>

      {/* For you if */}
      <section className="sec" aria-labelledby="v3-for-title">
        <div className="wrap">
          <Mark>Is this right for you?</Mark>
          <h2 id="v3-for-title">This coaching may be for you if</h2>
          <ul className="v3-ilist">
            {forYou.map((item, i) => (
              <li key={i} data-reveal>
                <span className="bi" aria-hidden="true"><item.icon /></span>
                <span>{item.parts}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* What can change */}
      <section className="v3-band band-walk" aria-labelledby="v3-change-title">
        <Mark center><span style={{ color: "var(--sand)" }}>What to expect</span></Mark>
        <h2 id="v3-change-title">What can begin to change?</h2>
        <div className="text">
          <p>Conscious parenting is not an overnight transformation, and it doesn't promise a home without conflict or difficult days.</p>
          <p>It is about creating a more enjoyable experience of parenting, both for yourself and your child, one conscious choice at a time.</p>
          <p className="accent">The goal isn't to change your child into the child you imagined. It is to change the way you show up in the relationship, creating space for both of you to grow.</p>
        </div>
      </section>

      {/* How it works */}
      <section className="sec bg-sand" aria-labelledby="v3-how-title">
        <div className="wrap">
          <div className="center">
            <Mark center>The process</Mark>
            <h2 id="v3-how-title">How does 1:1 coaching work?</h2>
          </div>
          <div className="v3-steps">
            {steps.map((s, i) => (
              <article key={s.title} className="v3-step" data-reveal>
                <div className="num" aria-hidden="true">{i + 1}</div>
                <h3>{s.title}</h3>
                {s.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="sec" aria-labelledby="v3-approach-title">
        <div className="wrap v3-split rev">
          <div className="photo">
            <img src="/v3/images/piggyback.jpg" alt="Divya laughing with her daughter on her back" loading="lazy" style={{ width: "100%", height: 520, objectFit: "cover", objectPosition: "50% 25%", borderRadius: "var(--r-lg)" }} />
          </div>
          <div className="prose">
            <Mark>My approach</Mark>
            <h2 id="v3-approach-title">Every parent carries a story, and that story influences how they parent.</h2>
            <p>My approach to Conscious Parenting is influenced by the work of Dr. Shefali Tsabary and its integration of Eastern philosophical wisdom and Western psychological insights.</p>
            <p>As a certified Conscious Coaching and Conscious Parenting practitioner, and a working mother of two, I bring both my training and my own lived experience to this work.</p>
            <a href={versionPath(base, "/about")} className="btn btn-teal" style={{ marginTop: 28 }}>Read my story</a>
          </div>
        </div>
      </section>

      {/* Book */}
      <section className="sec bg-sand" aria-labelledby="v3-book-title">
        <div className="wrap">
          <div className="v3-book-card shadow-card" data-reveal>
            <Mark center>Free 20-minute call</Mark>
            <h2 id="v3-book-title">Ready to begin?</h2>
            <p className="lead">Start with a free discovery call to see whether we feel like the right fit.</p>
            <a href={versionPath(base, "/contact#book")} className="btn btn-teal">Book a free discovery call</a>
          </div>
        </div>
      </section>
    </main>
    </V3Layout>
  );
}
