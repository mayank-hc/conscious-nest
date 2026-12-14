import { Check } from "lucide-react";
import { home, imageUrl, strongRest } from "@/versions/content";
import { PreviewHeader, PreviewFooter, useReveal, useLightbox, VersionShell, versionPath } from "@/versions/shell";
import type { VersionId } from "@/versions/shell";

export function V5Home({ version = "v5" }: { version?: VersionId }) {
  const base = `/${version}`;
  const revealRef = useReveal();
  const { setZoom, lightbox } = useLightbox();
  return (
    <VersionShell version={version} header={<PreviewHeader version={version} />} footer={<PreviewFooter version={version} />}>
      <main ref={revealRef} className="v5-main">
        {lightbox}

        {/* Split hero: sand panel with text left, full-height photo right. */}
        <section className="v5-hero">
          <div className="v5-hero-copy" data-reveal>
            <p className="v5-kicker">{home.hero.kicker}</p>
            <h1>{home.hero.title}</h1>
            <p className="v5-lede">{home.hero.sub}</p>
            <div className="v5-actions">
              <a href="#book" className="v5-btn v5-btn-solid">Book a free discovery call</a>
              <a href={home.hero.primaryHref} className="v5-btn v5-btn-line">Learn more</a>
            </div>
            <ul className="v5-trust">
              {home.trust.map((t) => <li key={t}><Check aria-hidden="true" />{t}</li>)}
            </ul>
          </div>
          <button type="button" className="v5-hero-photo" onClick={() => setZoom(imageUrl("divya-with-son"))} aria-label="Enlarge photo of Divya with her son">
            <img src={imageUrl("divya-with-son")} alt="Divya with her son" width={2576} height={1719} fetchPriority="high" />
          </button>
        </section>

        {/* Sound like you: alternating numbered rows over sand. */}
        <section className="v5-sec" aria-labelledby="v5-sound">
          <div className="v5-wrap">
            <p className="v5-mark">{home.soundMark}</p>
            <h2 id="v5-sound">{home.soundTitle}</h2>
            <div className="v5-signs">
              {home.signs.map((s, i) => (
                <article key={s.strong} className="v5-sign" data-reveal>
                  <span className="v5-count" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{s.strong}</h3>
                    <p>{s.rest}</p>
                  </div>
                  {i % 2 === 0 ? (
                    <button type="button" className="v5-sign-photo" onClick={() => setZoom(imageUrl(i === 0 ? "baby-floor" : "piggyback"))} aria-label="Enlarge photo" tabIndex={-1} aria-hidden="true">
                      <img src={imageUrl(i === 0 ? "baby-floor" : "piggyback")} alt="" loading="lazy" />
                    </button>
                  ) : null}
                </article>
              ))}
              <div className="v5-sign v5-seen" data-reveal>
                <div>
                  {home.seen.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
                  <a href="#book" className="v5-btn v5-btn-solid" style={{ marginTop: 18 }}>Book a free discovery call</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="v5-sec v5-teal" id="approach" aria-labelledby="v5-battle">
          <div className="v5-wrap v5-battle">
            <div data-reveal>
              <h2 id="v5-battle">{home.battle.title}</h2>
              <p className="v5-story">{home.battle.story}</p>
              <p className="v5-turn">{home.battle.turn}</p>
            </div>
            <aside className="v5-blueprint" data-reveal>
              <button type="button" onClick={() => setZoom(imageUrl("beach-water"))} aria-label="Enlarge photo: shoreline">
                <img src={imageUrl("beach-water")} alt="" loading="lazy" />
              </button>
              <div>
                <p className="v5-bp-q">{home.battle.blueprintQ}</p>
                <h3>{home.battle.blueprintTitle}</h3>
                <p>{home.battle.blueprintBody}</p>
              </div>
            </aside>
          </div>
        </section>

        <section className="v5-sec" aria-labelledby="v5-struggle">
          <div className="v5-wrap">
            <p className="v5-mark v5-center">{home.struggleMark}</p>
            <h2 id="v5-struggle" className="v5-center-title">{home.struggleTitle}</h2>
            <div className="v5-struggles">
              {home.struggles.map((s, i) => (
                <article key={s.title} className={`v5-struggle${i === 0 ? " v5-first" : ""}`} data-reveal>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="v5-sec v5-sand" aria-labelledby="v5-reg">
          <div className="v5-wrap">
            <p className="v5-mark v5-center">{home.regMark}</p>
            <h2 id="v5-reg" className="v5-center-title">{home.regTitle}</h2>
            <p className="v5-reg-sub">{home.regSub}</p>
            <div className="v5-columns">
              <div className="v5-col v5-col-old" data-reveal>
                <h3>Most traditional parenting advice</h3>
                <ul>{home.oldWays.map((w, i) => <li key={i}>{strongRest(w)}</li>)}</ul>
              </div>
              <div className="v5-col v5-col-new" data-reveal>
                <h3>Conscious parenting</h3>
                <ul>{home.newWays.map((w, i) => <li key={i}>{strongRest(w)}</li>)}</ul>
              </div>
            </div>
            <p className="v5-not-permissive" data-reveal>{home.notPermissive}</p>
            <div className="v5-shift v5-center" data-reveal>
              {home.shift.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
          </div>
        </section>

        <section className="v5-sec" aria-labelledby="v5-imagine">
          <div className="v5-wrap v5-imagine">
            <div>
              <p className="v5-mark">{home.imagineMark}</p>
              <h2 id="v5-imagine">{home.imagineTitle}</h2>
              <ul className="v5-checks">
                {home.imagine.map((line, i) => <li key={i} data-reveal><Check aria-hidden="true" /><span>{strongRest(line)}</span></li>)}
              </ul>
            </div>
            <div className="v5-reframe" data-reveal>
              {home.reframe.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
          </div>
        </section>

        <section className="v5-sec v5-sand" id="services" aria-labelledby="v5-services">
          <div className="v5-wrap">
            <p className="v5-mark v5-center">{home.servicesMark}</p>
            <h2 id="v5-services" className="v5-center-title">{home.servicesTitle}</h2>
            <div className="v5-coaching" data-reveal>
              <div>
                <h3>{home.coaching.title}</h3>
                <p>{home.coaching.body}</p>
                <a href={versionPath(base, "/services")} className="v5-btn v5-btn-solid">{home.coaching.cta}</a>
              </div>
              <img src={imageUrl("baby-floor")} alt="Divya coaching a parent on the floor with her baby" loading="lazy" style={{ objectPosition: "60% 42%" }} />
            </div>
            <p className="v5-tiles-label">{home.tilesLabel}</p>
            <div className="v5-tiles">
              {home.tiles.map((t) => (
                <article key={t.title} className="v5-tile" data-reveal>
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

        <section className="v5-sec" id="testimonials" aria-labelledby="v5-quotes">
          <div className="v5-wrap">
            <p className="v5-mark v5-center">{home.testimonialsMark}</p>
            <h2 id="v5-quotes" className="v5-center-title">{home.testimonialsTitle}</h2>
            <p className="v5-quotes-lead v5-center">{home.testimonialsLead}</p>
            <div className="v5-quotes">
              {home.quotes.map((q, i) => (
                <figure key={q.name} className={`v5-quote${i === 1 ? " v5-quote-lift" : ""}`} data-reveal>
                  <blockquote>{q.text}</blockquote>
                  <figcaption><cite>{q.name}<span>{q.detail}</span></cite></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="v5-sec v5-teal" id="about" aria-labelledby="v5-about">
          <div className="v5-wrap v5-about">
            <button type="button" className="v5-round" onClick={() => setZoom(imageUrl("divya-portrait"))} aria-label="Enlarge photo of Divya">
              <img src={imageUrl("divya-portrait")} alt="Divya, conscious parenting coach" loading="lazy" style={{ objectPosition: "50% 22%" }} />
            </button>
            <div>
              <p className="v5-mark v5-on-dark">{home.aboutSplit.mark}</p>
              <h2 id="v5-about" style={{ color: "#fff" }}>{home.aboutSplit.opener}</h2>
              {home.aboutSplit.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <p className="v5-belief v5-on-dark">{home.aboutSplit.belief}</p>
              <p>{home.aboutSplit.afterBelief}</p>
              <a href={versionPath(base, "/about")} className="v5-btn v5-btn-light" style={{ marginTop: 24 }}>{home.aboutSplit.cta}</a>
            </div>
          </div>
        </section>

        <section className="v5-sec" aria-labelledby="v5-closing">
          <div className="v5-wrap v5-center">
            <h2 id="v5-closing" className="v5-center-title" style={{ marginInline: "auto" }}>{home.closing.title}</h2>
            <div className="v5-narrow" style={{ marginTop: 18 }}>
              {home.closing.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
          </div>
        </section>

        <section className="v5-sec v5-sand" id="book" aria-labelledby="v5-book">
          <div className="v5-book" data-reveal>
            <p className="v5-mark v5-center">{home.book.mark}</p>
            <h2 id="v5-book">{home.book.title}</h2>
            <p className="v5-book-lead">{home.book.lead}</p>
            <a href={versionPath(base, "/contact#book")} className="v5-btn v5-btn-solid">{home.book.cta}</a>
          </div>
        </section>
      </main>
    </VersionShell>
  );
}
