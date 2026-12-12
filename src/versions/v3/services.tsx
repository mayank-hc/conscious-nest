import { services, imageUrl, forYouParts } from "@/versions/content";
import { PreviewHeader, PreviewFooter, useReveal, VersionShell, versionPath } from "@/versions/shell";
import type { VersionId } from "@/versions/shell";

export function V3Services({ version = "v3" }: { version?: VersionId }) {
  const base = `/${version}`;
  const revealRef = useReveal();
  return (
    <VersionShell version={version} header={<PreviewHeader version={version} />} footer={<PreviewFooter version={version} />}>
      <main ref={revealRef} className="v3-main">
        <section className="v3-hero v3-page-hero">
          <div className="v3-hero-text" data-reveal>
            <p className="v3-kicker">{services.hero.mark}</p>
            <h1>{services.hero.title}</h1>
            {services.hero.leads.map((l) => <p key={l.slice(0, 20)} className="v3-hero-sub">{l}</p>)}
            <p className="v3-hero-line">{services.hero.heroLine}</p>
            <div className="v3-hero-actions">
              <a href={versionPath(base, "/contact#book")} className="v3-btn v3-btn-solid">{services.hero.cta}</a>
            </div>
          </div>
          <div className="v3-hero-media" aria-hidden="true">
            <img src={imageUrl(services.hero.image)} alt="" fetchPriority="high" style={{ objectPosition: "45% 72%" }} />
          </div>
        </section>

        <section className="v3-sec" aria-labelledby="v3-for">
          <p className="v3-mark">{services.forYouMark}</p>
          <h2 id="v3-for">{services.forYouTitle}</h2>
          <ul className="v3-foryou">
            {services.forYou.map((line, i) => (
              <li key={i} data-reveal><span>{forYouParts(line)}</span></li>
            ))}
          </ul>
        </section>

        <section className="v3-closing" style={{ backgroundImage: `linear-gradient(180deg, rgba(15,60,62,.7), rgba(15,60,62,.85)), url(${imageUrl(services.change.image)})` }} aria-labelledby="v3-change">
          <p className="v3-mark v3-on-dark v3-center">{services.change.mark}</p>
          <h2 id="v3-change">{services.change.title}</h2>
          <div>
            {services.change.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            <p className="v3-final-serif">{services.change.accent}</p>
          </div>
        </section>

        <section className="v3-sec v3-sand" aria-labelledby="v3-how">
          <p className="v3-mark v3-center">{services.howMark}</p>
          <h2 id="v3-how" className="v3-center-title">{services.howTitle}</h2>
          <div className="v3-steps">
            {services.steps.map((s, i) => (
              <article key={s.title} className="v3-step" data-reveal>
                <span className="v3-step-num" aria-hidden="true">{i + 1}</span>
                <h3>{s.title}</h3>
                {s.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
              </article>
            ))}
          </div>
        </section>

        <section className="v3-sec" aria-labelledby="v3-approach">
          <div className="v3-split">
            <div className="v3-photo" aria-hidden="true">
              <img src={imageUrl(services.approach.image)} alt="" loading="lazy" style={{ objectPosition: "50% 25%" }} />
            </div>
            <div>
              <p className="v3-mark">{services.approach.mark}</p>
              <h2 id="v3-approach">{services.approach.title}</h2>
              {services.approach.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <a href={versionPath(base, "/about")} className="v3-btn v3-btn-solid" style={{ marginTop: 24 }}>{services.approach.cta}</a>
            </div>
          </div>
        </section>

        <section className="v3-sec v3-sand" aria-labelledby="v3-book">
          <div className="v3-book" data-reveal>
            <p className="v3-mark v3-center">{services.book.mark}</p>
            <h2 id="v3-book">{services.book.title}</h2>
            <p className="v3-book-lead">{services.book.lead}</p>
            <a href={versionPath(base, "/contact#book")} className="v3-btn v3-btn-solid">{services.book.cta}</a>
          </div>
        </section>
      </main>
    </VersionShell>
  );
}
