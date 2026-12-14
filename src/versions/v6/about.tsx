import { Sprout, BookOpen, RefreshCw, Link2, HeartHandshake, Sun, Award, Heart, Briefcase, Globe } from "lucide-react";
import { about, imageUrl } from "@/versions/content";
import { PreviewHeader, PreviewFooter, useReveal, useLightbox, VersionShell, versionPath } from "@/versions/shell";
import type { VersionId } from "@/versions/shell";

const factIcons = [Award, Heart, Briefcase, Globe];
const beliefIcons = [Sprout, BookOpen, RefreshCw, Link2, HeartHandshake];

export function V6About({ version = "v6" }: { version?: VersionId }) {
  const base = `/${version}`;
  const revealRef = useReveal();
  const { setZoom, lightbox } = useLightbox();
  return (
    <VersionShell version={version} header={<PreviewHeader version={version} />} footer={<PreviewFooter version={version} />}>
      <main ref={revealRef} className="v6-main">
        {lightbox}

        <section className="v6-hero">
          <button type="button" className="v6-hero-photo" onClick={() => setZoom(imageUrl(about.hero.image))} aria-label={`Enlarge photo: ${about.hero.imageAlt}`}>
            <img src={imageUrl(about.hero.image)} alt={about.hero.imageAlt} fetchPriority="high" style={{ objectPosition: "60% 40%" }} />
          </button>
          <div className="v6-hero-card" data-reveal>
            <p className="v6-kicker">{about.hero.mark}</p>
            <h1>{about.hero.title}</h1>
            <p className="v6-lede">{about.hero.lead}</p>
            <div className="v6-actions">
              <a href={versionPath(base, "/contact#book")} className="v6-btn v6-btn-solid">{about.hero.cta}</a>
            </div>
          </div>
        </section>

        <section className="v6-sec" aria-labelledby="v6-why">
          <div className="v6-wrap v6-rail">
            <div className="v6-rail-head">
              <p className="v6-mark">{about.why.subLine}</p>
              <h2 id="v6-why">{about.why.title}</h2>
              <p className="v6-belief">{about.why.pull}</p>
              <div className="v6-media-stack">
                <button type="button" onClick={() => setZoom(imageUrl("divya-portrait"))} aria-label="Enlarge photo of Divya">
                  <img src={imageUrl("divya-portrait")} alt="" loading="lazy" style={{ objectPosition: "50% 30%" }} />
                </button>
              </div>
            </div>
            <div className="v6-prose">
              {about.why.paras.map((p) => <p key={p.slice(0, 20)} data-reveal>{p}</p>)}
              <div className="v6-facts">
                {about.facts.map((f, i) => {
                  const Icon = factIcons[i] ?? Sprout;
                  return (
                    <div key={f.strong} className="v6-fact" data-reveal>
                      <span className="v6-dot" aria-hidden="true"><Icon /></span>
                      <p><strong>{f.strong}</strong>{f.rest}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="v6-sec v6-sand" aria-labelledby="v6-mother">
          <div className="v6-wrap v6-battle">
            <button type="button" className="v6-photo v6-photo-tall" onClick={() => setZoom(imageUrl(about.motherhood.image))} aria-label={`Enlarge photo: ${about.motherhood.imageAlt}`}>
              <img src={imageUrl(about.motherhood.image)} alt={about.motherhood.imageAlt} loading="lazy" style={{ objectPosition: "55% 30%" }} />
            </button>
            <div className="v6-battle-copy">
              <h2 id="v6-mother" style={{ color: "var(--teal-deep)" }}>{about.motherhood.title}</h2>
              {about.motherhood.paras.map((p) => <p key={p.slice(0, 20)} data-reveal>{p}</p>)}
              <p className="v6-belief" data-reveal>{about.motherhood.pull}</p>
              <p data-reveal>{about.motherhood.afterPull}</p>
            </div>
          </div>
        </section>

        <section className="v6-sec v6-deep v6-centered-section" aria-labelledby="v6-question">
          <div className="v6-wrap">
            <p className="v6-mark v6-on-dark v6-center">{about.questioning.mark}</p>
            <h2 id="v6-question" className="v6-center-title" style={{ color: "#fff" }}>{about.questioning.title}</h2>
            <div className="v6-narrow v6-center" style={{ marginTop: 20 }}>
              {about.questioning.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
            <p className="v6-big-quote" data-reveal>{about.questioning.bigQuote}</p>
            <p className="v6-center" style={{ marginTop: 16 }}>{about.questioning.closer}</p>
          </div>
        </section>

        <section className="v6-sec" aria-labelledby="v6-work">
          <div className="v6-wrap v6-rail">
            <div className="v6-rail-head">
              <h2 id="v6-work">{about.workingMother.title}</h2>
              <p className="v6-belief">{about.workingMother.pull}</p>
              <div className="v6-media-stack">
                <button type="button" onClick={() => setZoom(imageUrl(about.workingMother.image))} aria-label={`Enlarge photo: ${about.workingMother.imageAlt}`}>
                  <img src={imageUrl(about.workingMother.image)} alt="" loading="lazy" style={{ objectPosition: "50% 22%" }} />
                </button>
              </div>
            </div>
            <div className="v6-prose">
              {about.workingMother.paras.map((p) => <p key={p.slice(0, 20)} data-reveal>{p}</p>)}
            </div>
          </div>
        </section>

        <section className="v6-sec v6-sand" aria-labelledby="v6-believe">
          <div className="v6-wrap">
            <p className="v6-mark v6-center">My beliefs</p>
            <h2 id="v6-believe" className="v6-center-title">{about.beliefsIntro.title}</h2>
            <div className="v6-narrow v6-center" style={{ marginTop: 16 }}>
              {about.beliefsIntro.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
            <div className="v6-beliefs">
              {about.beliefs.map((b, i) => {
                const Icon = beliefIcons[i] ?? Sprout;
                return (
                  <article key={b.title} className={`v6-belief v6-belief-${i}`} data-reveal>
                    <span className="v6-dot" aria-hidden="true"><Icon /></span>
                    <h3>{b.title}</h3>
                    <p>{b.body}</p>
                  </article>
                );
              })}
              <article className="v6-belief v6-belief-wide" data-reveal>
                <span className="v6-dot" aria-hidden="true"><Sun /></span>
                <h3>Above all</h3>
                <p>{about.aboveAll}</p>
              </article>
            </div>
          </div>
        </section>

        <section className="v6-sec" aria-labelledby="v6-who">
          <div className="v6-wrap v6-narrow">
            <p className="v6-mark">{about.who.mark}</p>
            <h2 id="v6-who">{about.who.title}</h2>
            <p className="v6-belief">{about.who.pull}</p>
            {about.who.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            <a href={versionPath(base, "/services")} className="v6-btn v6-btn-solid" style={{ marginTop: 22 }}>{about.who.cta}</a>
          </div>
        </section>

        <section className="v6-sec v6-sand" aria-labelledby="v6-beyond">
          <div className="v6-wrap v6-battle">
            <div className="v6-battle-copy">
              <h2 id="v6-beyond">{about.beyond.title}</h2>
              {about.beyond.paras.map((p, i) => (
                <p key={p.slice(0, 20)} data-reveal>{i === 2 ? (
                  <>This is part of what inspired me to bring the <strong>Conscious Parenting Book Club</strong> and <strong>Conscious Circle</strong> to life, because sometimes a conversation, a shared reflection or a different perspective can open a door we didn't know was there.</>
                ) : p}</p>
              ))}
            </div>
            <button type="button" className="v6-photo v6-photo-tall" onClick={() => setZoom(imageUrl(about.beyond.image))} aria-label={`Enlarge photo: ${about.beyond.imageAlt}`}>
              <img src={imageUrl(about.beyond.image)} alt={about.beyond.imageAlt} loading="lazy" style={{ objectPosition: "50% 55%" }} />
            </button>
          </div>
        </section>

        <section className="v6-sec v6-centered-section" aria-labelledby="v6-final" style={{ textAlign: "center" }}>
          <div className="v6-wrap">
            <p className="v6-mark v6-center">{about.final.mark}</p>
            <h2 id="v6-final" className="v6-center-title" style={{ marginInline: "auto" }}>{about.final.title}</h2>
            <div className="v6-narrow" style={{ marginTop: 18 }}>
              {about.final.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <p className="v6-final-serif">{about.final.serifLine}</p>
            </div>
            <a href={versionPath(base, "/contact#book")} className="v6-btn v6-btn-solid" style={{ marginTop: 26 }}>{about.final.cta}</a>
          </div>
        </section>
      </main>
    </VersionShell>
  );
}
