import { Award, Briefcase, Globe, Heart, Link2, RefreshCw, Sprout, BookOpen, HeartHandshake, Sun } from "lucide-react";
import { about, imageUrl } from "@/versions/content";
import { PreviewHeader, PreviewFooter, useReveal, useLightbox, VersionShell, versionPath } from "@/versions/shell";
import type { VersionId } from "@/versions/shell";

const factIcons = [Award, Heart, Briefcase, Globe];
const beliefIcons = [Sprout, BookOpen, RefreshCw, Link2, HeartHandshake];

export function V3About({ version = "v3" }: { version?: VersionId }) {
  const base = `/${version}`;
  const revealRef = useReveal();
  const { setZoom, lightbox } = useLightbox();
  return (
    <VersionShell version={version} header={<PreviewHeader version={version} />} footer={<PreviewFooter version={version} />}>
      <main ref={revealRef} className="v3-main">
        {lightbox}

        <section className="v3-hero v3-page-hero">
          <div className="v3-hero-text" data-reveal>
            <p className="v3-kicker">{about.hero.mark}</p>
            <h1>{about.hero.title}</h1>
            <p className="v3-hero-sub">{about.hero.lead}</p>
            <div className="v3-hero-actions">
              <a href={versionPath(base, "/contact#book")} className="v3-btn v3-btn-solid">{about.hero.cta}</a>
            </div>
          </div>
          <button type="button" className="v3-hero-media" onClick={() => setZoom(imageUrl(about.hero.image))} aria-label={`Enlarge photo: ${about.hero.imageAlt}`}>
            <img src={imageUrl(about.hero.image)} alt={about.hero.imageAlt} fetchPriority="high" style={{ objectPosition: "60% 40%" }} />
          </button>
        </section>

        <section className="v3-sec" aria-labelledby="v3-why">
          <div className="v3-narrow">
            <h2 id="v3-why">{about.why.title}</h2>
            <p className="v3-sub-line">{about.why.subLine}</p>
            {about.why.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            <p className="v3-belief">{about.why.pull}</p>
            <div className="v3-facts">
              {about.facts.map((f, i) => {
                const Icon = factIcons[i] ?? Sprout;
                return (
                  <div key={f.strong} className="v3-fact" data-reveal>
                    <span className="v3-dot" aria-hidden="true"><Icon /></span>
                    <p><strong>{f.strong}</strong>{f.rest}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="v3-sec v3-sand" aria-labelledby="v3-mother">
          <div className="v3-split">
            <button type="button" className="v3-photo" onClick={() => setZoom(imageUrl(about.motherhood.image))} aria-label={`Enlarge photo: ${about.motherhood.imageAlt}`}>
              <img src={imageUrl(about.motherhood.image)} alt={about.motherhood.imageAlt} loading="lazy" style={{ objectPosition: "55% 30%" }} />
            </button>
            <div>
              <h2 id="v3-mother">{about.motherhood.title}</h2>
              {about.motherhood.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <p className="v3-belief">{about.motherhood.pull}</p>
              <p>{about.motherhood.afterPull}</p>
            </div>
          </div>
        </section>

        <section className="v3-sec v3-teal" aria-labelledby="v3-question">
          <div className="v3-split">
            <div>
              <p className="v3-mark v3-on-dark">{about.questioning.mark}</p>
              <h2 id="v3-question">{about.questioning.title}</h2>
              {about.questioning.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
            <div>
              <p className="v3-big-quote">{about.questioning.bigQuote}</p>
              <p style={{ marginTop: 24 }}>{about.questioning.closer}</p>
            </div>
          </div>
        </section>

        <section className="v3-sec" aria-labelledby="v3-work">
          <div className="v3-split">
            <button type="button" className="v3-photo" onClick={() => setZoom(imageUrl(about.workingMother.image))} aria-label={`Enlarge photo: ${about.workingMother.imageAlt}`}>
              <img src={imageUrl(about.workingMother.image)} alt={about.workingMother.imageAlt} loading="lazy" style={{ objectPosition: "45% 72%" }} />
            </button>
            <div>
              <h2 id="v3-work">{about.workingMother.title}</h2>
              {about.workingMother.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <p className="v3-belief">{about.workingMother.pull}</p>
            </div>
          </div>
        </section>

        <section className="v3-sec v3-sand" aria-labelledby="v3-believe">
          <p className="v3-mark v3-center">My beliefs</p>
          <h2 id="v3-believe" className="v3-center-title">{about.beliefsIntro.title}</h2>
          <div className="v3-narrow" style={{ textAlign: "center" }}>
            {about.beliefsIntro.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
          <div className="v3-beliefs">
            {about.beliefs.map((b, i) => {
              const Icon = beliefIcons[i] ?? Sprout;
              return (
                <article key={b.title} className="v3-belief" data-reveal>
                  <span className="v3-dot" aria-hidden="true"><Icon /></span>
                  <h3>{b.title}</h3>
                  <p>{b.body}</p>
                </article>
              );
            })}
            <article className="v3-belief v3-wide" data-reveal>
              <span className="v3-dot" aria-hidden="true"><Sun /></span>
              <h3>Above all</h3>
              <p>{about.aboveAll}</p>
            </article>
          </div>
        </section>

        <section className="v3-sec" aria-labelledby="v3-who">
          <div className="v3-split">
            <div>
              <p className="v3-mark">{about.who.mark}</p>
              <h2 id="v3-who">{about.who.title}</h2>
              <p className="v3-belief">{about.who.pull}</p>
            </div>
            <div>
              {about.who.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <a href={versionPath(base, "/services")} className="v3-btn v3-btn-solid" style={{ marginTop: 24 }}>{about.who.cta}</a>
            </div>
          </div>
        </section>

        <section className="v3-sec v3-sand" aria-labelledby="v3-beyond">
          <div className="v3-split">
            <div>
              <h2 id="v3-beyond">{about.beyond.title}</h2>
              {about.beyond.paras.map((p, i) => (
                <p key={p.slice(0, 20)}>{i === 2 ? bookClubLine() : p}</p>
              ))}
            </div>
            <button type="button" className="v3-photo" onClick={() => setZoom(imageUrl(about.beyond.image))} aria-label={`Enlarge photo: ${about.beyond.imageAlt}`}>
              <img src={imageUrl(about.beyond.image)} alt={about.beyond.imageAlt} loading="lazy" style={{ objectPosition: "50% 55%" }} />
            </button>
          </div>
        </section>

        <section className="v3-closing" style={{ backgroundImage: `linear-gradient(180deg, rgba(15,60,62,.62), rgba(15,60,62,.8)), url(${imageUrl(about.final.image)})` }} aria-labelledby="v3-final">
          <p className="v3-mark v3-on-dark v3-center">{about.final.mark}</p>
          <h2 id="v3-final">{about.final.title}</h2>
          <div>
            {about.final.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            <p className="v3-final-serif">{about.final.serifLine}</p>
          </div>
          <a href={versionPath(base, "/contact#book")} className="v3-btn v3-btn-ghost" style={{ marginTop: 24 }}>{about.final.cta}</a>
        </section>
      </main>
    </VersionShell>
  );
}

function bookClubLine() {
  return (
    <>
      This is part of what inspired me to bring the <strong>Conscious Parenting Book Club</strong> and <strong>Conscious Circle</strong> to life, because sometimes a conversation, a shared reflection or a different perspective can open a door we didn't know was there.
    </>
  );
}
