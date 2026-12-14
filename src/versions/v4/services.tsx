import { services, imageUrl, forYouParts } from "@/versions/content";
import { PreviewHeader, PreviewFooter, useReveal, VersionShell, versionPath } from "@/versions/shell";
import type { VersionId } from "@/versions/shell";

export function V4Services({ version = "v4" }: { version?: VersionId }) {
  const base = `/${version}`;
  const revealRef = useReveal();
  return (
    <VersionShell version={version} header={<PreviewHeader version={version} />} footer={<PreviewFooter version={version} />}>
      <main ref={revealRef} className="v4-main">
        <section className="v4-hero v4-page-hero v4-sanctuary-hero">
          <img className="v4-hero-image" src={imageUrl(services.hero.image)} alt="" width={1600} height={1067} fetchPriority="high" />
          <p className="v4-kicker" data-reveal>{services.hero.mark}</p>
          <h1 data-reveal>{services.hero.title}</h1>
          <p className="v4-hero-sub" data-reveal>{services.hero.leads[0]}</p>
          <p className="v4-hero-sub" data-reveal style={{ marginTop: 10 }}>{services.hero.leads[1]}</p>
          <p className="v4-hero-line" data-reveal>{services.hero.heroLine}</p>
          <div className="v4-hero-actions" data-reveal>
            <a href={versionPath(base, "/contact#book")} className="v4-btn v4-btn-light">{services.hero.cta}</a>
          </div>
        </section>

        <section className="v4-sec" aria-labelledby="v4-for">
          <div className="v4-wrap">
            <p className="v4-mark v4-center">{services.forYouMark}</p>
            <h2 id="v4-for" className="v4-center-title">{services.forYouTitle}</h2>
            <div className="v4-foryou">
              {services.forYou.map((line, i) => (
                <article key={i} className="v4-foryou-item" data-reveal>
                  <span className="v4-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <p>{forYouParts(line)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="v4-sec v4-teal" aria-labelledby="v4-change">
          <div className="v4-wrap v4-narrow v4-center">
            <p className="v4-mark v4-on-dark v4-center">{services.change.mark}</p>
            <h2 id="v4-change" style={{ color: "#fff", marginInline: "auto" }}>{services.change.title}</h2>
            <div style={{ marginTop: 20 }}>
              {services.change.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <p className="v4-final-serif">{services.change.accent}</p>
            </div>
          </div>
        </section>

        <section className="v4-sec v4-sand" aria-labelledby="v4-how">
          <div className="v4-wrap">
            <p className="v4-mark v4-center">{services.howMark}</p>
            <h2 id="v4-how" className="v4-center-title">{services.howTitle}</h2>
            <div className="v4-steps">
              {services.steps.map((s, i) => (
                <article key={s.title} className="v4-step" data-reveal>
                  <span className="v4-step-num" aria-hidden="true">{i + 1}</span>
                  <h3>{s.title}</h3>
                  {s.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="v4-sec" aria-labelledby="v4-approach">
          <div className="v4-wrap v4-story-split">
            <div className="v4-story-photo" aria-hidden="true">
              <img src={imageUrl(services.approach.image)} alt="" loading="lazy" style={{ objectPosition: "50% 25%" }} />
            </div>
            <div>
              <p className="v4-mark">{services.approach.mark}</p>
              <h2 id="v4-approach">{services.approach.title}</h2>
              {services.approach.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <a href={versionPath(base, "/about")} className="v4-btn v4-btn-solid" style={{ marginTop: 24 }}>{services.approach.cta}</a>
            </div>
          </div>
        </section>

        <section className="v4-sec v4-sand" id="book" aria-labelledby="v4-book">
          <div className="v4-book" data-reveal>
            <p className="v4-mark v4-center">{services.book.mark}</p>
            <h2 id="v4-book">{services.book.title}</h2>
            <p className="v4-book-lead">{services.book.lead}</p>
            <a href={versionPath(base, "/contact#book")} className="v4-btn v4-btn-solid">{services.book.cta}</a>
          </div>
        </section>
      </main>
    </VersionShell>
  );
}
