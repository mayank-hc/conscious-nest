import { services, imageUrl, forYouParts } from "@/versions/content";
import { PreviewHeader, PreviewFooter, useReveal, VersionShell, versionPath } from "@/versions/shell";
import type { VersionId } from "@/versions/shell";

export function V6Services({ version = "v6" }: { version?: VersionId }) {
  const base = `/${version}`;
  const revealRef = useReveal();
  return (
    <VersionShell version={version} header={<PreviewHeader version={version} />} footer={<PreviewFooter version={version} />}>
      <main ref={revealRef} className="v6-main">
        <section className="v6-hero">
          <button type="button" className="v6-hero-photo" onClick={() => {}} style={{ cursor: "default" }} aria-hidden="true" tabIndex={-1}>
            <img src={imageUrl(services.hero.image)} alt="" fetchPriority="high" style={{ objectPosition: "45% 72%" }} />
          </button>
          <div className="v6-hero-card" data-reveal>
            <p className="v6-kicker">{services.hero.mark}</p>
            <h1>{services.hero.title}</h1>
            {services.hero.leads.map((l) => <p key={l.slice(0, 20)} className="v6-lede">{l}</p>)}
            <p className="v6-hero-line">{services.hero.heroLine}</p>
            <div className="v6-actions">
              <a href={versionPath(base, "/contact#book")} className="v6-btn v6-btn-solid">{services.hero.cta}</a>
            </div>
          </div>
        </section>

        <section className="v6-sec" aria-labelledby="v6-for">
          <div className="v6-wrap">
            <p className="v6-mark">{services.forYouMark}</p>
            <h2 id="v6-for" className="v6-h-wide">{services.forYouTitle}</h2>
            <div className="v6-foryou">
              {services.forYou.map((line, i) => (
                <article key={i} className={`v6-foryou-item v6-foryou-${i % 2}`} data-reveal>
                  <p>{forYouParts(line)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="v6-sec v6-deep" aria-labelledby="v6-change">
          <div className="v6-wrap v6-narrow v6-center">
            <p className="v6-mark v6-on-dark v6-center">{services.change.mark}</p>
            <h2 id="v6-change" style={{ color: "#fff", marginInline: "auto" }}>{services.change.title}</h2>
            <div style={{ marginTop: 20 }}>
              {services.change.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <p className="v6-final-serif">{services.change.accent}</p>
            </div>
          </div>
        </section>

        <section className="v6-sec v6-sand" aria-labelledby="v6-how">
          <div className="v6-wrap">
            <p className="v6-mark v6-center">{services.howMark}</p>
            <h2 id="v6-how" className="v6-center-title">{services.howTitle}</h2>
            <div className="v6-steps">
              {services.steps.map((s, i) => (
                <article key={s.title} className={`v6-step v6-step-${i}`} data-reveal>
                  <span className="v6-step-num" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{s.title}</h3>
                    {s.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="v6-sec" aria-labelledby="v6-approach">
          <div className="v6-wrap v6-battle">
            <div className="v6-battle-copy">
              <p className="v6-mark">{services.approach.mark}</p>
              <h2 id="v6-approach">{services.approach.title}</h2>
              {services.approach.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <a href={versionPath(base, "/about")} className="v6-btn v6-btn-solid" style={{ marginTop: 22 }}>{services.approach.cta}</a>
            </div>
            <div className="v6-photo v6-photo-tall" aria-hidden="true">
              <img src={imageUrl(services.approach.image)} alt="" loading="lazy" style={{ objectPosition: "50% 25%" }} />
            </div>
          </div>
        </section>

        <section className="v6-sec v6-sand" id="book" aria-labelledby="v6-book">
          <div className="v6-book" data-reveal>
            <p className="v6-mark v6-center">{services.book.mark}</p>
            <h2 id="v6-book">{services.book.title}</h2>
            <p className="v6-book-lead">{services.book.lead}</p>
            <a href={versionPath(base, "/contact#book")} className="v6-btn v6-btn-solid">{services.book.cta}</a>
          </div>
        </section>
      </main>
    </VersionShell>
  );
}
