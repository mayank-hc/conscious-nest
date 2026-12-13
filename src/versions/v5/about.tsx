import { Sprout, BookOpen, RefreshCw, Link2, HeartHandshake, Sun, Award, Heart, Briefcase, Globe } from "lucide-react";
import { about, imageUrl } from "@/versions/content";
import { PreviewHeader, PreviewFooter, useReveal, useLightbox, VersionShell, versionPath } from "@/versions/shell";
import type { VersionId } from "@/versions/shell";

const factIcons = [Award, Heart, Briefcase, Globe];
const beliefIcons = [Sprout, BookOpen, RefreshCw, Link2, HeartHandshake];

export function V5About({ version = "v5" }: { version?: VersionId }) {
  const base = `/${version}`;
  const revealRef = useReveal();
  const { setZoom, lightbox } = useLightbox();
  return (
    <VersionShell version={version} header={<PreviewHeader version={version} />} footer={<PreviewFooter version={version} />}>
      <main ref={revealRef} className="v5-main">
        {lightbox}

        <section className="v5-hero">
          <div className="v5-hero-copy" data-reveal>
            <p className="v5-kicker">{about.hero.mark}</p>
            <h1>{about.hero.title}</h1>
            <p className="v5-lede">{about.hero.lead}</p>
            <div className="v5-actions">
              <a href={versionPath(base, "/contact#book")} className="v5-btn v5-btn-solid">{about.hero.cta}</a>
            </div>
          </div>
          <button type="button" className="v5-hero-photo" onClick={() => setZoom(imageUrl(about.hero.image))} aria-label={`Enlarge photo: ${about.hero.imageAlt}`}>
            <img src={imageUrl(about.hero.image)} alt={about.hero.imageAlt} fetchPriority="high" style={{ objectPosition: "60% 40%" }} />
          </button>
        </section>

        <section className="v5-sec" aria-labelledby="v5-why">
          <div className="v5-wrap v5-why">
            <div>
              <h2 id="v5-why">{about.why.title}</h2>
              <p className="v5-sub-line">{about.why.subLine}</p>
              {about.why.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <p className="v5-belief">{about.why.pull}</p>
            </div>
            <div className="v5-facts">
              {about.facts.map((f, i) => {
                const Icon = factIcons[i] ?? Sprout;
                return (
                  <div key={f.strong} className="v5-fact" data-reveal>
                    <span className="v5-dot" aria-hidden="true"><Icon /></span>
                    <p><strong>{f.strong}</strong>{f.rest}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="v5-sec v5-sand" aria-labelledby="v5-mother">
          <div className="v5-wrap v5-mirror">
            <button type="button" className="v5-arch" onClick={() => setZoom(imageUrl(about.motherhood.image))} aria-label={`Enlarge photo: ${about.motherhood.imageAlt}`}>
              <img src={imageUrl(about.motherhood.image)} alt={about.motherhood.imageAlt} loading="lazy" style={{ objectPosition: "55% 30%" }} />
            </button>
            <div>
              <h2 id="v5-mother">{about.motherhood.title}</h2>
              {about.motherhood.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <p className="v5-belief">{about.motherhood.pull}</p>
              <p>{about.motherhood.afterPull}</p>
            </div>
          </div>
        </section>

        <section className="v5-sec v5-teal" aria-labelledby="v5-question">
          <div className="v5-wrap">
            <p className="v5-mark v5-on-dark v5-center">{about.questioning.mark}</p>
            <h2 id="v5-question" className="v5-center-title" style={{ color: "#fff" }}>{about.questioning.title}</h2>
            <div className="v5-narrow v5-center" style={{ marginTop: 20 }}>
              {about.questioning.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
            <p className="v5-big-quote" data-reveal>{about.questioning.bigQuote}</p>
            <p className="v5-center" style={{ marginTop: 16 }}>{about.questioning.closer}</p>
          </div>
        </section>

        <section className="v5-sec" aria-labelledby="v5-work">
          <div className="v5-wrap v5-mirror v5-mirror-reverse">
            <div>
              <h2 id="v5-work">{about.workingMother.title}</h2>
              {about.workingMother.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <p className="v5-belief">{about.workingMother.pull}</p>
            </div>
            <button type="button" className="v5-arch" onClick={() => setZoom(imageUrl(about.workingMother.image))} aria-label={`Enlarge photo: ${about.workingMother.imageAlt}`}>
              <img src={imageUrl(about.workingMother.image)} alt={about.workingMother.imageAlt} loading="lazy" style={{ objectPosition: "45% 72%" }} />
            </button>
          </div>
        </section>

        <section className="v5-sec v5-sand" aria-labelledby="v5-believe">
          <div className="v5-wrap">
            <p className="v5-mark v5-center">My beliefs</p>
            <h2 id="v5-believe" className="v5-center-title">{about.beliefsIntro.title}</h2>
            <div className="v5-narrow v5-center" style={{ marginTop: 16 }}>
              {about.beliefsIntro.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
            <div className="v5-beliefs">
              {about.beliefs.map((b, i) => {
                const Icon = beliefIcons[i] ?? Sprout;
                return (
                  <article key={b.title} className="v5-belief" data-reveal>
                    <span className="v5-dot" aria-hidden="true"><Icon /></span>
                    <h3>{b.title}</h3>
                    <p>{b.body}</p>
                  </article>
                );
              })}
              <article className="v5-belief v5-wide" data-reveal>
                <span className="v5-dot" aria-hidden="true"><Sun /></span>
                <h3>Above all</h3>
                <p>{about.aboveAll}</p>
              </article>
            </div>
          </div>
        </section>

        <section className="v5-sec" aria-labelledby="v5-who">
          <div className="v5-wrap v5-narrow">
            <p className="v5-mark">{about.who.mark}</p>
            <h2 id="v5-who">{about.who.title}</h2>
            <p className="v5-belief">{about.who.pull}</p>
            {about.who.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            <a href={versionPath(base, "/services")} className="v5-btn v5-btn-solid" style={{ marginTop: 22 }}>{about.who.cta}</a>
          </div>
        </section>

        <section className="v5-sec v5-sand" aria-labelledby="v5-beyond">
          <div className="v5-wrap v5-mirror">
            <div>
              <h2 id="v5-beyond">{about.beyond.title}</h2>
              {about.beyond.paras.map((p, i) => (
                <p key={p.slice(0, 20)}>{i === 2 ? (
                  <>This is part of what inspired me to bring the <strong>Conscious Parenting Book Club</strong> and <strong>Conscious Circle</strong> to life, because sometimes a conversation, a shared reflection or a different perspective can open a door we didn't know was there.</>
                ) : p}</p>
              ))}
            </div>
            <button type="button" className="v5-arch" onClick={() => setZoom(imageUrl(about.beyond.image))} aria-label={`Enlarge photo: ${about.beyond.imageAlt}`}>
              <img src={imageUrl(about.beyond.image)} alt={about.beyond.imageAlt} loading="lazy" style={{ objectPosition: "50% 55%" }} />
            </button>
          </div>
        </section>

        <section className="v5-sec v5-teal" aria-labelledby="v5-final" style={{ textAlign: "center" }}>
          <div className="v5-wrap">
            <p className="v5-mark v5-on-dark v5-center">{about.final.mark}</p>
            <h2 id="v5-final" style={{ color: "#fff", marginInline: "auto" }}>{about.final.title}</h2>
            <div className="v5-narrow" style={{ marginTop: 18 }}>
              {about.final.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <p className="v5-final-serif">{about.final.serifLine}</p>
            </div>
            <a href={versionPath(base, "/contact#book")} className="v5-btn v5-btn-light" style={{ marginTop: 26 }}>{about.final.cta}</a>
          </div>
        </section>
      </main>
    </VersionShell>
  );
}
