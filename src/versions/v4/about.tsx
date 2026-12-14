import { Sprout, BookOpen, RefreshCw, Link2, HeartHandshake, Sun, Award, Heart, Briefcase, Globe } from "lucide-react";
import { about, imageUrl } from "@/versions/content";
import { PreviewHeader, PreviewFooter, useReveal, useLightbox, VersionShell, versionPath } from "@/versions/shell";
import type { VersionId } from "@/versions/shell";

const factIcons = [Award, Heart, Briefcase, Globe];
const beliefIcons = [Sprout, BookOpen, RefreshCw, Link2, HeartHandshake];

export function V4About({ version = "v4" }: { version?: VersionId }) {
  const base = `/${version}`;
  const revealRef = useReveal();
  const { setZoom, lightbox } = useLightbox();
  return (
    <VersionShell version={version} header={<PreviewHeader version={version} />} footer={<PreviewFooter version={version} />}>
      <main ref={revealRef} className="v4-main">
        {lightbox}

        <section className="v4-hero v4-page-hero v4-sanctuary-hero">
          <img className="v4-hero-image" src={imageUrl(about.hero.image)} alt="" width={1600} height={1067} fetchPriority="high" />
          <p className="v4-kicker" data-reveal>{about.hero.mark}</p>
          <h1 data-reveal>{about.hero.title}</h1>
          <p className="v4-hero-sub" data-reveal>{about.hero.lead}</p>
          <div className="v4-hero-actions" data-reveal>
            <a href={versionPath(base, "/contact#book")} className="v4-btn v4-btn-light">{about.hero.cta}</a>
          </div>
        </section>

        <section className="v4-sec" aria-labelledby="v4-why">
          <div className="v4-wrap v4-why">
            <div>
              <h2 id="v4-why">{about.why.title}</h2>
              <p className="v4-sub-line">{about.why.subLine}</p>
              {about.why.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <p className="v4-belief">{about.why.pull}</p>
            </div>
            <div className="v4-facts">
              {about.facts.map((f, i) => {
                const Icon = factIcons[i] ?? Sprout;
                return (
                  <div key={f.strong} className="v4-fact" data-reveal>
                    <span className="v4-dot" aria-hidden="true"><Icon /></span>
                    <p><strong>{f.strong}</strong>{f.rest}</p>
                  </div>
                );
              })}
              <button type="button" className="v4-fact v4-fact-photo" onClick={() => setZoom(imageUrl(about.hero.image))} aria-label={`Enlarge photo: ${about.hero.imageAlt}`}>
                <img src={imageUrl(about.hero.image)} alt={about.hero.imageAlt} loading="lazy" style={{ objectPosition: "60% 40%" }} />
              </button>
            </div>
          </div>
        </section>

        <section className="v4-sec v4-sand" aria-labelledby="v4-mother">
          <div className="v4-wrap v4-story-split">
            <button type="button" className="v4-story-photo" onClick={() => setZoom(imageUrl(about.motherhood.image))} aria-label={`Enlarge photo: ${about.motherhood.imageAlt}`}>
              <img src={imageUrl(about.motherhood.image)} alt={about.motherhood.imageAlt} loading="lazy" style={{ objectPosition: "55% 30%" }} />
            </button>
            <div>
              <h2 id="v4-mother">{about.motherhood.title}</h2>
              {about.motherhood.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <p className="v4-belief">{about.motherhood.pull}</p>
              <p>{about.motherhood.afterPull}</p>
            </div>
          </div>
        </section>

        <section className="v4-sec v4-teal" aria-labelledby="v4-question">
          <div className="v4-wrap">
            <p className="v4-mark v4-on-dark v4-center">{about.questioning.mark}</p>
            <h2 id="v4-question" className="v4-center-title" style={{ color: "#fff" }}>{about.questioning.title}</h2>
            <div className="v4-narrow v4-center" style={{ marginTop: 20 }}>
              {about.questioning.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
            <p className="v4-big-quote" data-reveal>{about.questioning.bigQuote}</p>
            <p className="v4-center" style={{ marginTop: 18 }}>{about.questioning.closer}</p>
          </div>
        </section>

        <section className="v4-sec" aria-labelledby="v4-work">
          <div className="v4-wrap v4-story-split">
            <div>
              <h2 id="v4-work">{about.workingMother.title}</h2>
              {about.workingMother.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <p className="v4-belief">{about.workingMother.pull}</p>
            </div>
            <button type="button" className="v4-story-photo" onClick={() => setZoom(imageUrl(about.workingMother.image))} aria-label={`Enlarge photo: ${about.workingMother.imageAlt}`}>
              <img src={imageUrl(about.workingMother.image)} alt={about.workingMother.imageAlt} loading="lazy" style={{ objectPosition: "50% 22%" }} />
            </button>
          </div>
        </section>

        <section className="v4-sec v4-sand" aria-labelledby="v4-believe">
          <div className="v4-wrap">
            <p className="v4-mark v4-center">My beliefs</p>
            <h2 id="v4-believe" className="v4-center-title">{about.beliefsIntro.title}</h2>
            <div className="v4-narrow v4-center" style={{ marginTop: 16 }}>
              {about.beliefsIntro.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
            <div className="v4-beliefs">
              {about.beliefs.map((b, i) => {
                const Icon = beliefIcons[i] ?? Sprout;
                return (
                  <article key={b.title} className="v4-belief" data-reveal>
                    <span className="v4-dot" aria-hidden="true"><Icon /></span>
                    <h3>{b.title}</h3>
                    <p>{b.body}</p>
                  </article>
                );
              })}
              <article className="v4-belief v4-wide" data-reveal>
                <span className="v4-dot" aria-hidden="true"><Sun /></span>
                <h3>Above all</h3>
                <p>{about.aboveAll}</p>
              </article>
            </div>
          </div>
        </section>

        <section className="v4-sec" aria-labelledby="v4-who">
          <div className="v4-wrap v4-narrow">
            <p className="v4-mark">{about.who.mark}</p>
            <h2 id="v4-who">{about.who.title}</h2>
            <p className="v4-belief">{about.who.pull}</p>
            {about.who.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            <a href={versionPath(base, "/services")} className="v4-btn v4-btn-solid" style={{ marginTop: 24 }}>{about.who.cta}</a>
          </div>
        </section>

        <section className="v4-sec v4-sand" aria-labelledby="v4-beyond">
          <div className="v4-wrap v4-story-split">
            <div>
              <h2 id="v4-beyond">{about.beyond.title}</h2>
              {about.beyond.paras.map((p, i) => (
                <p key={p.slice(0, 20)}>{i === 2 ? (
                  <>This is part of what inspired me to bring the <strong>Conscious Parenting Book Club</strong> and <strong>Conscious Circle</strong> to life, because sometimes a conversation, a shared reflection or a different perspective can open a door we didn't know was there.</>
                ) : p}</p>
              ))}
            </div>
            <button type="button" className="v4-story-photo" onClick={() => setZoom(imageUrl(about.beyond.image))} aria-label={`Enlarge photo: ${about.beyond.imageAlt}`}>
              <img src={imageUrl(about.beyond.image)} alt={about.beyond.imageAlt} loading="lazy" style={{ objectPosition: "50% 55%" }} />
            </button>
          </div>
        </section>

        <section className="v4-sec" style={{ textAlign: "center" }} aria-labelledby="v4-final">
          <div className="v4-wrap">
            <p className="v4-mark v4-center">{about.final.mark}</p>
            <h2 id="v4-final" className="v4-center-title" style={{ marginInline: "auto" }}>{about.final.title}</h2>
            <div className="v4-narrow" style={{ marginTop: 20 }}>
              {about.final.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <p className="v4-final-serif">{about.final.serifLine}</p>
            </div>
            <a href={versionPath(base, "/contact#book")} className="v4-btn v4-btn-solid" style={{ marginTop: 28 }}>{about.final.cta}</a>
          </div>
        </section>
      </main>
    </VersionShell>
  );
}
