import { services, imageUrl, forYouParts } from "@/versions/content";
import { PreviewHeader, PreviewFooter, useReveal, VersionShell, versionPath } from "@/versions/shell";
import type { VersionId } from "@/versions/shell";

export function V5Services({ version = "v5" }: { version?: VersionId }) {
  const base = `/${version}`;
  const revealRef = useReveal();
  return (
    <VersionShell version={version} header={<PreviewHeader version={version} />} footer={<PreviewFooter version={version} />}>
      <main ref={revealRef} className="v5-main">
        <section className="v5-hero">
          <div className="v5-hero-copy" data-reveal>
            <p className="v5-kicker">{services.hero.mark}</p>
            <h1>{services.hero.title}</h1>
            {services.hero.leads.map((l) => <p key={l.slice(0, 20)} className="v5-lede">{l}</p>)}
            <p className="v5-hero-line">{services.hero.heroLine}</p>
            <div className="v5-actions">
              <a href={versionPath(base, "/contact#book")} className="v5-btn v5-btn-solid">{services.hero.cta}</a>
            </div>
          </div>
          <div className="v5-hero-photo" aria-hidden="true">
            <img src={imageUrl(services.hero.image)} alt="" fetchPriority="high" style={{ objectPosition: "45% 72%" }} />
          </div>
        </section>

        <section className="v5-sec" aria-labelledby="v5-for">
          <div className="v5-wrap">
            <p className="v5-mark">{services.forYouMark}</p>
            <h2 id="v5-for">{services.forYouTitle}</h2>
            <ul className="v5-foryou">
              {services.forYou.map((line, i) => (
                <li key={i} data-reveal><span>{forYouParts(line)}</span></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="v5-sec v5-teal" aria-labelledby="v5-change">
          <div className="v5-wrap v5-narrow v5-center">
            <p className="v5-mark v5-on-dark v5-center">{services.change.mark}</p>
            <h2 id="v5-change" style={{ color: "#fff", marginInline: "auto" }}>{services.change.title}</h2>
            <div style={{ marginTop: 20 }}>
              {services.change.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <p className="v5-final-serif">{services.change.accent}</p>
            </div>
          </div>
        </section>

        <section className="v5-sec v5-sand" aria-labelledby="v5-how">
          <div className="v5-wrap">
            <p className="v5-mark v5-center">{services.howMark}</p>
            <h2 id="v5-how" className="v5-center-title">{services.howTitle}</h2>
            <div className="v5-steps">
              {services.steps.map((s, i) => (
                <article key={s.title} className="v5-step" data-reveal>
                  <span className="v5-step-num" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{s.title}</h3>
                    {s.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="v5-sec" aria-labelledby="v5-approach">
          <div className="v5-wrap v5-mirror">
            <div className="v5-arch" aria-hidden="true">
              <img src={imageUrl(services.approach.image)} alt="" loading="lazy" style={{ objectPosition: "50% 25%" }} />
            </div>
            <div>
              <p className="v5-mark">{services.approach.mark}</p>
              <h2 id="v5-approach">{services.approach.title}</h2>
              {services.approach.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <a href={versionPath(base, "/about")} className="v5-btn v5-btn-solid" style={{ marginTop: 22 }}>{services.approach.cta}</a>
            </div>
          </div>
        </section>

        <section className="v5-sec v5-sand" id="book" aria-labelledby="v5-book">
          <div className="v5-book" data-reveal>
            <p className="v5-mark v5-center">{services.book.mark}</p>
            <h2 id="v5-book">{services.book.title}</h2>
            <p className="v5-book-lead">{services.book.lead}</p>
            <a href={versionPath(base, "/contact#book")} className="v5-btn v5-btn-solid">{services.book.cta}</a>
          </div>
        </section>
      </main>
    </VersionShell>
  );
}
