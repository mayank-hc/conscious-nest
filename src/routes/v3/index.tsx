import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Check, Clock, Globe, BadgeCheck, Quote } from "lucide-react";
import { Mark, useReveal, useLightbox, useVersionBase, versionPath } from "@/components/v3/shell";
import { v3HeadLinks, V3Layout } from "@/components/v3/layout";

export const Route = createFileRoute("/v3/")({
  head: () => ({
    meta: [
      { title: "Conscious Nest | Conscious Parenting Coaching" },
      { name: "description", content: "Conscious parenting coaching for working mothers. Find the pause between trigger and reaction, and stay calm, close and connected, even on your busiest weeks." },
      { property: "og:title", content: "Conscious Nest | Conscious Parenting Coaching" },
      { property: "og:description", content: "Raise connected kids without quitting your career. Book a free 20-minute discovery call with Divya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: v3HeadLinks().links,
  }),
  component: V3Home,
});

function TrustStrip() {
  const items = [
    { icon: BadgeCheck, text: "Certified Conscious Coaching Practitioner" },
    { icon: Globe, text: "Online sessions, worldwide" },
    { icon: Clock, text: "Free 20-minute discovery call" },
  ];
  return (
    <div className="trust" data-reveal>
      {items.map(({ icon: Icon, text }) => (
        <span key={text}><Icon aria-hidden="true" />{text}</span>
      ))}
    </div>
  );
}

function Section({
  id,
  className = "",
  children,
  labelledBy,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
  labelledBy?: string;
}) {
  return (
    <section id={id} className={`sec ${className}`.trim()} aria-labelledby={labelledBy}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function V3Home() {
  const base = useVersionBase();
  const revealRef = useReveal();
  const { setZoom, lightbox } = useLightbox();

  const signs = [
    { strong: "Stretched thin.", rest: <>Work, school runs, endless calendars. And somewhere in there, <span className="ul">you disappeared.</span></> },
    { strong: "Not the parent you planned to be.", rest: <>The tantrums or the teen attitude have you wondering, <em>&ldquo;Who is this child?&rdquo;</em></> },
    { strong: "Patient in theory. Snapping in practice.", rest: <>You're exhausted and stressed, and the yelling comes out before you realise it.</> },
    { strong: "Parenting solo, even with a partner.", rest: <>You're stuck as the &ldquo;bad cop&rdquo; while the rules get undone behind you.</> },
    { strong: "Calm until your buttons get pushed.", rest: <>Then <span className="ul">your own childhood takes the wheel.</span></> },
  ];

  const struggles = [
    { title: "You react, then regret it", body: "You know what to say and you want to stay patient, but frustration wins. The same triggers and arguments keep coming back." },
    { title: "A strong-willed child", body: "Your child has a mind of their own. Every request turns into a negotiation, a battle or a slammed door." },
    { title: "Screens are the third parent", body: "You don't know where to draw the line, and you're worried about your child's relationship with technology and AI. Maybe your own too." },
    { title: "Not on the same team", body: "One of you is \u201ctoo soft,\u201d the other \u201ctoo strict,\u201d and your child is caught in the middle or learns to play you off each other." },
    { title: "Everything is changing at once", body: "A new baby, school or country. Puberty or menopause. You're both adjusting, and neither of you knows quite how." },
    { title: "Your teenager feels like a stranger", body: "The conversations are shorter and the doors close more often. You want to stay close without feeling pushed away." },
    { title: "You carry the invisible load", body: "School emails, activities, appointments, birthdays, meals, work, and everyone's emotions, while still somehow looking after yourself." },
  ];

  const oldWays = [
    <><strong>Starts with the child</strong> and their behaviour.</>,
    <><strong>Asks</strong> <em>&ldquo;How do I get my child to listen?&rdquo;</em></>,
    <><strong>Relies on</strong> rewards, punishments and consequences.</>,
    <><strong>Treats tantrums and back talk</strong> as problems to shut down.</>,
    <><strong>Measures success</strong> by how well your child obeys.</>,
    <><strong>Leaves your own triggers</strong> out of the picture.</>,
  ];

  const newWays = [
    <><strong>Starts with you,</strong> your awareness and your own patterns.</>,
    <><strong>Asks</strong> <em>&ldquo;What is happening in me, and in my child, right now?&rdquo;</em></>,
    <><strong>Relies on</strong> connection, clear boundaries and repair.</>,
    <><strong>Sees behaviour as communication,</strong> often of an unmet need or a big feeling.</>,
    <><strong>Measures success</strong> by trust, closeness and how you repair.</>,
    <><strong>Works on your triggers,</strong> so you can respond rather than react.</>,
  ];

  const imagine = [
    <><strong>Recognise your triggers</strong> <span className="ul">before they take over.</span></>,
    <><strong>Pause, regulate yourself</strong> and <span className="ul">respond rather than react.</span></>,
    <><strong>Hold boundaries</strong> with <em>warmth, clarity and consistency.</em></>,
    <><strong>Navigate difficult conversations</strong> <span className="ul">without every disagreement becoming a battle.</span></>,
    <><strong>Repair after difficult moments</strong> <em>without getting stuck in guilt and self-criticism.</em></>,
    <><strong>Stay connected to your child</strong> as they <span className="ul">grow, change and become their own person.</span></>,
    <><strong>Make space for your own identity,</strong> <em>needs and emotional wellbeing</em> <span className="ul">beyond motherhood.</span></>,
  ];

  const tiles = [
    { img: "garden", title: "Healing yourself", body: "I help you rewrite the script you inherited, so your children can write their own." },
    { img: "piggyback", title: "Understanding your children", body: "I help parents see adolescence differently, so they can parent their teenagers differently." },
    { img: "beach-walk", title: "Reconnecting with your partner", body: "The best gift you can give your child is two parents who still love and support each other." },
  ];

  const quotes = [
    { text: "Divya is a compassionate and empathetic coach. She coaches with an open heart and her full presence. As her advisor in Dr. Shefali's Conscious Parenting and Life Coaching Institute, I have witnessed her ability to coach others with skill and honesty. She creates a safe space for her clients to recognize patterns and achieve their goals.", name: "Janet Philbin, LCSW", detail: "Certified Conscious Parenting Coach and author of Show Up For Yourself: A Guide to Inner Awareness and Growth" },
    { text: "I found Divya to be incredibly insightful. She created a safe and welcoming space that allowed me to open up, share deeply, and explore things with honesty. What stood out most to me was her direct and honest feedback, her clarity, and the way she gently but firmly held me accountable. I truly appreciated her approach and the depth she brought to each session.", name: "Rosarmy Ramirez", detail: "Bali" },
    { text: "Being coached by Divya was a truly beautiful and enriching experience. I felt so comfortable, heard, and supported throughout our sessions. What I especially appreciated was the warmth, empathy, and genuine presence she brought to each interaction. Her thoughtful questions helped me pause, look within, and discover perspectives I may not have explored otherwise. I never felt judged or rushed, but gently guided through my own process of self-discovery. I am deeply grateful for this experience and for the care and intention she brought to our coaching journey. Wishing Divya all the love and best wishes!!", name: "Mitika", detail: "Coached by Divya in triad sessions at Dr. Shefali's Institute" },
  ];

  return (
    <V3Layout>
      <main ref={revealRef}>
      {lightbox}

      {/* Hero */}
      <section className="v3-hero" aria-labelledby="v3-hero-title">
        <img src="/v3/images/hero.jpg" alt="" fetchPriority="high" />
        <div className="v3-hero-scrim" />
        <div className="wrap v3-hero-inner">
          <p className="v3-kicker">Conscious parenting for working mothers</p>
          <h1 id="v3-hero-title">Raise connected kids without quitting your career</h1>
          <p className="v3-hero-sub">Your child isn't the problem. Stress and autopilot are. Conscious parenting gives you the pause between trigger and reaction, so you can stay calm, close and connected, even on your busiest weeks.</p>
          <div className="v3-actions">
            <a href="#approach" className="btn btn-light">Learn more</a>
            <a href="#book" className="btn btn-outline">Book a free discovery call</a>
          </div>
          <TrustStrip />
        </div>
      </section>

      {/* Sounds like you */}
      <Section labelledBy="v3-sound-title">
        <div className="v3-intro">
          <div className="v3-collage" aria-hidden="true">
            <button type="button" className="v3-collage-a" onClick={() => setZoom("/v3/images/baby-floor.jpg")} aria-label="Enlarge photo: mother and child playing on the floor">
              <img src="/v3/images/baby-floor.jpg" alt="" loading="lazy" />
            </button>
            <button type="button" className="v3-collage-b" onClick={() => setZoom("/v3/images/piggyback.jpg")} aria-label="Enlarge photo: Divya with her daughter">
              <img src="/v3/images/piggyback.jpg" alt="" loading="lazy" />
            </button>
          </div>
          <div>
            <Mark>Does this sound like you?</Mark>
            <h2 id="v3-sound-title">Motherhood is already hard. Doing it while working full time is a whole other level.</h2>
            <ul className="v3-signs">
              {signs.map((s) => (
                <li key={s.strong} data-reveal>
                  <span className="bi" aria-hidden="true"><Clock /></span>
                  <span className="bt"><strong>{s.strong}</strong> {s.rest}</span>
                </li>
              ))}
            </ul>
            <div className="v3-seen" data-reveal>
              <p>I see you. I understand you. Because I am you, navigating this journey too, with my two kids.</p>
              <p>Let's make parenting less about controlling your child's behaviour and more about understanding what is happening beneath the surface, in them and in you.</p>
            </div>
            <a href="#book" className="btn btn-teal" style={{ marginTop: 28 }}>Book a free discovery call</a>
          </div>
        </div>
      </Section>

      {/* Daily battle + blueprint */}
      <section className="sec bg-teal" id="approach" aria-labelledby="v3-battle-title">
        <div className="wrap v3-battle">
          <div data-reveal>
            <h2 id="v3-battle-title">You have these stressful moments every single day.</h2>
            <p className="v3-story">Same battle. Different day. Shoes not on. Homework not done. Screen still glowing. Then the back talk, the eye roll, the &ldquo;no.&rdquo; The slammed door. The &ldquo;You don't understand!&rdquo; And just like that, you snap.</p>
            <p className="v3-turn">In that split second, you weren't responding to your child. You were reacting to something much deeper.</p>
          </div>
          <div className="v3-blueprint shadow-card" data-reveal>
            <img src="/v3/images/beach-water.jpg" alt="" loading="lazy" />
            <div className="v3-blueprint-body">
              <p className="v3-blueprint-q">What if the next battle ended differently?</p>
              <h3>We are not parenting from a blank slate. We are parenting from a blueprint.</h3>
              <p>Every one of us carries an invisible script, shaped by our childhood experiences, the way we were parented, inherited beliefs, cultural conditioning and expectations we may never have consciously questioned, or are not even aware of.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Struggles */}
      <Section className="bg-sand" labelledBy="v3-struggle-title">
        <div className="center">
          <Mark center>Be honest with yourself</Mark>
          <h2 id="v3-struggle-title" style={{ maxWidth: "24ch", margin: "0 auto" }}>You're afraid to admit it: parenting is a lot harder than you ever imagined.</h2>
        </div>
        <div className="v3-cards">
          {struggles.map((s) => (
            <article key={s.title} className="v3-card" data-reveal>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* Regulated parent */}
      <Section labelledBy="v3-reg-title">
        <div className="center">
          <Mark center>A different starting point</Mark>
          <h2 id="v3-reg-title" className="v3-big">The best gift you can give your child is an emotionally regulated parent.</h2>
          <p className="v3-small">Your child does not need a perfect parent, but a regulated one.</p>
        </div>
        <div className="v3-compare">
          <div className="v3-compare-old" data-reveal>
            <h3>Most traditional parenting advice</h3>
            <ul>
              {oldWays.map((item, i) => (
                <li key={i}><span className="v3-x" aria-hidden="true">&times;</span><span>{item}</span></li>
              ))}
            </ul>
          </div>
          <div className="v3-compare-new" data-reveal>
            <h3>Conscious parenting</h3>
            <ul>
              {newWays.map((item, i) => (
                <li key={i}><span className="v3-check" aria-hidden="true">&#10003;</span><span>{item}</span></li>
              ))}
            </ul>
          </div>
        </div>
        <p className="v3-not-permissive" data-reveal>And it is <span className="ul">not about being permissive</span>, abandoning boundaries or getting everything right.</p>
        <div className="v3-shift" data-reveal>
          <p>When you understand why you react, the reaction loosens its grip.</p>
          <p>You stop parenting from fear, ego and old expectations.</p>
          <p>You start being attuned to the child actually in front of you, and stop expecting them to behave in the way you imagined.</p>
        </div>
      </Section>

      {/* Imagine */}
      <Section className="bg-sand" labelledBy="v3-imagine-title">
        <div className="v3-imagine">
          <div>
            <Mark>What becomes possible</Mark>
            <h2 id="v3-imagine-title">Imagine being able to</h2>
            <ul className="v3-checks">
              {imagine.map((item, i) => (
                <li key={i} data-reveal><Check aria-hidden="true" /><span>{item}</span></li>
              ))}
            </ul>
          </div>
          <div className="v3-reframe" data-reveal>
            <p>This isn't about becoming a different mother.</p>
            <p>It's about becoming more conscious of the mother you already are.</p>
          </div>
        </div>
      </Section>

      {/* Services */}
      <Section id="services" labelledBy="v3-work-title">
        <div className="center">
          <Mark center>Services</Mark>
          <h2 id="v3-work-title">Ways to work with me</h2>
        </div>
        <div className="v3-coaching shadow-card" data-reveal>
          <img src="/v3/images/baby-floor.jpg" alt="Divya coaching a parent on the floor with her baby" loading="lazy" />
          <div className="v3-coaching-body">
            <h3>1:1 Conscious Parenting Coaching</h3>
            <p>Private sessions to understand your triggers, break inherited patterns and rebuild connection at home.</p>
            <a href={versionPath(base, "/services")} className="btn btn-teal">Learn more</a>
          </div>
        </div>
        <p className="v3-tiles-label">This is what I do with clients</p>
        <div className="v3-tiles">
          {tiles.map((t) => (
            <article key={t.title} className="v3-tile" data-reveal>
              <img src={`/v3/images/${t.img}.jpg`} alt="" loading="lazy" />
              <div className="v3-tile-body">
                <h4>{t.title}</h4>
                <p>{t.body}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Testimonials (placeholder quotes) */}
      <Section className="bg-sand" id="testimonials" labelledBy="v3-clients-title">
        <div className="center">
          <Mark center>Testimonials</Mark>
          <h2 id="v3-clients-title">What people say about Divya</h2>
          <p className="lead" style={{ marginTop: 10 }}>Real parents. Honest journeys. Meaningful shifts.</p>
        </div>
        <div className="v3-quotes">
          {quotes.map((q) => (
            <figure key={q.name} className="v3-quote shadow-card" data-reveal>
              <Quote aria-hidden="true" className="v3-quote-mark" />
              <blockquote>
                {q.text.split("\n\n").map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
              </blockquote>
              <figcaption>
                <cite>{q.name}<span>{q.detail}</span></cite>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* About */}
      <Section id="about" labelledBy="v3-about-title">
        <div className="v3-about">
          <button type="button" className="v3-portrait" onClick={() => setZoom("/v3/images/garden.jpg")} aria-label="Enlarge photo of Divya">
            <img src="/v3/images/garden.jpg" alt="Divya, conscious parenting coach" loading="lazy" />
          </button>
          <div>
            <Mark>About Divya</Mark>
            <h2 id="v3-about-title" className="v3-opener">I am not here to teach you how to be a perfect parent. I am here to help you become a more conscious one.</h2>
            <p>I'm Divya, a Certified Conscious Coach Practitioner, a working mother of two and, like you, a parent navigating the beautiful, messy and often unpredictable journey of raising children.</p>
            <p>I have worked in the corporate world, balancing a demanding career with the many responsibilities of motherhood. I know what it feels like to move between work calls, school runs, family commitments and the constant mental checklist that comes with being a mother.</p>
            <p className="v3-belief">My work is rooted in one simple belief: when we become conscious of the patterns we carry, we create the possibility of a different story for the next generation.</p>
            <p style={{ marginTop: 18 }}>And that is where the real work, and the real connection, begins.</p>
            <a href={versionPath(base, "/about")} className="btn btn-teal" style={{ marginTop: 28 }}>Read my story</a>
          </div>
        </div>
      </Section>

      {/* Book a call */}
      <section className="sec bg-sand" id="book" aria-labelledby="v3-book-title">
        <div className="wrap">
          <div className="v3-book-card shadow-card" data-reveal>
            <Mark center>Free 20-minute call</Mark>
            <h2 id="v3-book-title">You don't have to figure it all out on your own.</h2>
            <p className="lead">Let's start with a conversation. Book a free 20-minute call.</p>
            <a href={versionPath(base, "/contact#book")} className="btn btn-teal">Book your free call</a>
          </div>
        </div>
      </section>
    </main>
    </V3Layout>
  );
}
