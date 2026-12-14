import { Check } from "lucide-react";
import { home, imageUrl, strongRest } from "@/versions/content";
import { PreviewHeader, PreviewFooter, useReveal, useLightbox, VersionShell, versionPath } from "@/versions/shell";
import type { VersionId } from "@/versions/shell";

export function V4Home({ version = "v4" }: { version?: VersionId }) {
  const base = `/${version}`;
  const revealRef = useReveal();
  const { setZoom, lightbox } = useLightbox();
  return (
    <VersionShell version={version} header={<PreviewHeader version={version} />} footer={<PreviewFooter version={version} />}>
      <main ref={revealRef} className="v4-main">
        {lightbox}

        {/* Full-bleed photo hero with centered text. */}
        <section className="v4-hero v4-sanctuary-hero">
          <img className="v4-hero-image" src={imageUrl("divya-portrait")} alt="Divya, conscious parenting coach" width={1718} height={2576} fetchPriority="high" />
          <p className="v4-kicker" data-reveal>{home.hero.kicker}</p>
          <h1 data-reveal>{home.hero.title}</h1>
          <p className="v4-hero-sub" data-reveal>{home.hero.sub}</p>
          <div className="v4-hero-actions" data-reveal>
            <a href="#book" className="v4-btn v4-btn-light">Book a free discovery call</a>
            <a href={home.hero.primaryHref} className="v4-btn v4-btn-outline">Learn more</a>
          </div>
        </section>

        <section className="v4-strip" aria-label="Why families trust Divya">
          {home.trust.map((t) => <span key={t}><Check aria-hidden="true" />{t}</span>)}
        </section>

        <section className="v4-sec" aria-labelledby="v4-sound">
          <div className="v4-wrap">
            <p className="v4-mark v4-center">{home.soundMark}</p>
            <h2 id="v4-sound" className="v4-center-title">{home.soundTitle}</h2>
            <div className="v4-signs">
              {home.signs.map((s, i) => (
                <article key={s.strong} className="v4-sign" data-reveal>
                  <span className="v4-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{s.strong}</h3>
                    <p>{s.rest}</p>
                  </div>
                </article>
              ))}
              <div className="v4-sign v4-seen" data-reveal>
                <div>
                  {home.seen.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
                  <a href="#book" className="v4-btn v4-btn-solid" style={{ marginTop: 20 }}>Book a free discovery call</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="v4-sec v4-teal" id="approach" aria-labelledby="v4-battle">
          <div className="v4-wrap v4-battle">
            <div data-reveal>
              <h2 id="v4-battle">{home.battle.title}</h2>
              <p className="v4-story">{home.battle.story}</p>
              <p className="v4-turn">{home.battle.turn}</p>
            </div>
            <aside className="v4-blueprint" data-reveal>
              <p className="v4-bp-q">{home.battle.blueprintQ}</p>
              <h3>{home.battle.blueprintTitle}</h3>
              <p>{home.battle.blueprintBody}</p>
              <button type="button" onClick={() => setZoom(imageUrl("beach-water"))} aria-label="Enlarge photo: shoreline">
                <img src={imageUrl("beach-water")} alt="" loading="lazy" />
              </button>
            </aside>
          </div>
        </section>

        <section className="v4-sec" aria-labelledby="v4-struggle">
          <div className="v4-wrap">
            <p className="v4-mark v4-center">{home.struggleMark}</p>
            <h2 id="v4-struggle" className="v4-center-title">{home.struggleTitle}</h2>
            <div className="v4-cards">
              {home.struggles.map((s) => (
                <article key={s.title} className="v4-card" data-reveal>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="v4-sec v4-sand" aria-labelledby="v4-reg">
          <div className="v4-wrap">
            <p className="v4-mark v4-center">{home.regMark}</p>
            <h2 id="v4-reg" className="v4-center-title">{home.regTitle}</h2>
            <p className="v4-reg-sub">{home.regSub}</p>
            <div className="v4-table">
              <div className="v4-table-col v4-table-old" data-reveal>
                <h3>Most traditional parenting advice</h3>
                <ul>{home.oldWays.map((w, i) => <li key={i}>{strongRest(w)}</li>)}</ul>
              </div>
              <div className="v4-table-col v4-table-new" data-reveal>
                <h3>Conscious parenting</h3>
                <ul>{home.newWays.map((w, i) => <li key={i}>{strongRest(w)}</li>)}</ul>
              </div>
            </div>
            <p className="v4-not-permissive" data-reveal>{home.notPermissive}</p>
            <div className="v4-shift" data-reveal>
              {home.shift.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
          </div>
        </section>

        <section className="v4-sec" aria-labelledby="v4-imagine">
          <div className="v4-wrap v4-imagine">
            <div className="v4-reframe" data-reveal style={{ backgroundImage: `linear-gradient(180deg, rgba(15,60,62,.55), rgba(15,60,62,.75)), url(${imageUrl("beach-walk")})` }}>
              {home.reframe.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
            <div>
              <p className="v4-mark">{home.imagineMark}</p>
              <h2 id="v4-imagine">{home.imagineTitle}</h2>
              <ul className="v4-checks">
                {home.imagine.map((line, i) => <li key={i} data-reveal><Check aria-hidden="true" /><span>{strongRest(line)}</span></li>)}
              </ul>
            </div>
          </div>
        </section>

        <section className="v4-sec v4-sand" id="services" aria-labelledby="v4-services">
          <div className="v4-wrap">
            <p className="v4-mark v4-center">{home.servicesMark}</p>
            <h2 id="v4-services" className="v4-center-title">{home.servicesTitle}</h2>
            <div className="v4-coaching" data-reveal>
              <img src={imageUrl("baby-floor")} alt="Divya coaching a parent on the floor with her baby" loading="lazy" style={{ objectPosition: "60% 42%" }} />
              <div className="v4-coaching-body">
                <h3>{home.coaching.title}</h3>
                <p>{home.coaching.body}</p>
                <a href={versionPath(base, "/services")} className="v4-btn v4-btn-solid">{home.coaching.cta}</a>
              </div>
            </div>
            <p className="v4-tiles-label">{home.tilesLabel}</p>
            <div className="v4-tiles">
              {home.tiles.map((t) => (
                <article key={t.title} className="v4-tile" data-reveal>
                  <img src={imageUrl(t.image)} alt="" loading="lazy" />
                  <div>
                    <h4>{t.title}</h4>
                    <p>{t.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="v4-sec" id="testimonials" aria-labelledby="v4-quotes">
          <div className="v4-wrap">
            <p className="v4-mark v4-center">{home.testimonialsMark}</p>
            <h2 id="v4-quotes" className="v4-center-title">{home.testimonialsTitle}</h2>
            <p className="v4-quotes-lead">{home.testimonialsLead}</p>
            <div className="v4-quotes">
              {home.quotes.map((q) => (
                <figure key={q.name} className="v4-quote" data-reveal>
                  <blockquote>{q.text}</blockquote>
                  <figcaption><cite>{q.name}<span>{q.detail}</span></cite></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="v4-sec v4-teal" id="about" aria-labelledby="v4-about">
          <div className="v4-wrap v4-about">
            <button type="button" className="v4-portrait" onClick={() => setZoom(imageUrl("divya-portrait"))} aria-label="Enlarge photo of Divya">
              <img src={imageUrl("divya-portrait")} alt="Divya, conscious parenting coach" loading="lazy" style={{ objectPosition: "50% 22%" }} />
            </button>
            <div>
              <p className="v4-mark v4-on-dark">{home.aboutSplit.mark}</p>
              <h2 id="v4-about">{home.aboutSplit.opener}</h2>
              {home.aboutSplit.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <p className="v4-belief v4-on-dark">{home.aboutSplit.belief}</p>
              <p>{home.aboutSplit.afterBelief}</p>
              <a href={versionPath(base, "/about")} className="v4-btn v4-btn-light" style={{ marginTop: 26 }}>{home.aboutSplit.cta}</a>
            </div>
          </div>
        </section>

        <section className="v4-sec" aria-labelledby="v4-closing">
          <div className="v4-wrap">
            <h2 id="v4-closing" className="v4-center-title" style={{ maxWidth: "30ch" }}>{home.closing.title}</h2>
            <div className="v4-narrow" style={{ textAlign: "center", marginTop: 20 }}>
              {home.closing.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
          </div>
        </section>

        <section className="v4-sec v4-sand" id="book" aria-labelledby="v4-book">
          <div className="v4-book" data-reveal>
            <p className="v4-mark v4-center">{home.book.mark}</p>
            <h2 id="v4-book">{home.book.title}</h2>
            <p className="v4-book-lead">{home.book.lead}</p>
            <a href={versionPath(base, "/contact#book")} className="v4-btn v4-btn-solid">{home.book.cta}</a>
          </div>
        </section>
      </main>
    </VersionShell>
  );
}
