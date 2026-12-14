import { Check } from "lucide-react";
import { home, imageUrl, strongRest } from "@/versions/content";
import { PreviewHeader, PreviewFooter, useReveal, useLightbox, VersionShell, versionPath } from "@/versions/shell";
import type { VersionId } from "@/versions/shell";

export function V6Home({ version = "v6" }: { version?: VersionId }) {
  const base = `/${version}`;
  const heroPhoto = imageUrl("divya-portrait");
  const revealRef = useReveal();
  const { setZoom, lightbox } = useLightbox();
  return (
    <VersionShell version={version} header={<PreviewHeader version={version} />} footer={<PreviewFooter version={version} />}>
      <main ref={revealRef} className="v6-main">
        {lightbox}

        {/* Asymmetric hero: big offset type block overlapping the photo. */}
        <section className="v6-hero">
          <button type="button" className="v6-hero-photo" onClick={() => setZoom(heroPhoto)} aria-label="Enlarge portrait of Divya">
            <img src={heroPhoto} alt="Divya, conscious parenting coach" width={1718} height={2576} fetchPriority="high" style={{ objectPosition: "50% 30%" }} />
          </button>
          <div className="v6-hero-card" data-reveal>
            <p className="v6-kicker">{home.hero.kicker}</p>
            <h1>{home.hero.title}</h1>
            <p className="v6-lede">{home.hero.sub}</p>
            <div className="v6-actions">
              <a href="#book" className="v6-btn v6-btn-solid">Book a free discovery call</a>
              <a href={home.hero.primaryHref} className="v6-btn v6-btn-ghost">Learn more</a>
            </div>
            <ul className="v6-trust">
              {home.trust.map((t) => <li key={t}><Check aria-hidden="true" />{t}</li>)}
            </ul>
          </div>
        </section>

        {/* Sound like you: sticky-feel left rail with offset cards on the right. */}
        <section className="v6-sec" aria-labelledby="v6-sound">
          <div className="v6-wrap v6-rail">
            <div className="v6-rail-head">
              <p className="v6-mark">{home.soundMark}</p>
              <h2 id="v6-sound">{home.soundTitle}</h2>
              <div className="v6-seen">
                {home.seen.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              </div>
              <div className="v6-media-stack">
                <button type="button" onClick={() => setZoom(imageUrl("baby-floor"))} aria-label="Enlarge photo: mother and child playing on the floor">
                  <img src={imageUrl("baby-floor")} alt="" loading="lazy" style={{ objectPosition: "55% 40%" }} />
                </button>
                <button type="button" onClick={() => setZoom(imageUrl("piggyback"))} aria-label="Enlarge photo: Divya with her daughter">
                  <img src={imageUrl("piggyback")} alt="" loading="lazy" style={{ objectPosition: "50% 25%" }} />
                </button>
              </div>
            </div>
            <div className="v6-signs">
              {home.signs.map((s) => (
                <article key={s.strong} className="v6-sign" data-reveal>
                  <h3>{s.strong}</h3>
                  <p>{s.rest}</p>
                </article>
              ))}
              <a href="#book" className="v6-sign v6-sign-cta" data-reveal>
                <h3>Book a free discovery call</h3>
                <p>A free 20-minute conversation. No pressure, no obligation.</p>
              </a>
            </div>
          </div>
        </section>

        <section className="v6-sec v6-deep" id="approach" aria-labelledby="v6-battle">
          <div className="v6-wrap v6-battle">
            <button type="button" className="v6-photo v6-photo-tall" onClick={() => setZoom(imageUrl("beach-water"))} aria-label="Enlarge photo: shoreline">
              <img src={imageUrl("beach-water")} alt="" loading="lazy" style={{ objectPosition: "50% 60%" }} />
            </button>
            <div className="v6-battle-copy">
              <h2 className="v6-story-heading" data-reveal>{home.battle.title}</h2>
              <p data-reveal>{home.battle.story}</p>
              <p className="v6-mark v6-on-dark" data-reveal>{home.battle.blueprintQ}</p>
              <h2 id="v6-battle" style={{ color: "#fff" }} data-reveal>{home.battle.blueprintTitle}</h2>
              <p data-reveal>{home.battle.blueprintBody}</p>
              <p className="v6-turn" data-reveal>{home.battle.turn}</p>
            </div>
          </div>
        </section>

        <section className="v6-sec" aria-labelledby="v6-struggle">
          <div className="v6-wrap">
            <p className="v6-mark">{home.struggleMark}</p>
            <h2 id="v6-struggle" className="v6-h-wide">{home.struggleTitle}</h2>
            <div className="v6-mosaic">
              {home.struggles.map((s, i) => (
                <article key={s.title} className={`v6-mosaic-item v6-mosaic-${i % 3}${i === 1 ? " v6-accent" : ""}`} data-reveal>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="v6-sec v6-sand" aria-labelledby="v6-reg">
          <div className="v6-wrap">
            <p className="v6-mark v6-center">{home.regMark}</p>
            <h2 id="v6-reg" className="v6-center-title">{home.regTitle}</h2>
            <p className="v6-reg-sub">{home.regSub}</p>
            <div className="v6-ledger">
              <div className="v6-ledger-col" data-reveal>
                <h3>Most traditional parenting advice</h3>
                <ul>{home.oldWays.map((w, i) => <li key={i}>{strongRest(w)}</li>)}</ul>
              </div>
              <div className="v6-ledger-col v6-ledger-new" data-reveal>
                <h3>Conscious parenting</h3>
                <ul>{home.newWays.map((w, i) => <li key={i}>{strongRest(w)}</li>)}</ul>
              </div>
            </div>
            <p className="v6-not-permissive" data-reveal>{home.notPermissive}</p>
            <div className="v6-narrow v6-center v6-shift" data-reveal>
              {home.shift.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
          </div>
        </section>

        <section className="v6-sec" aria-labelledby="v6-imagine">
          <div className="v6-wrap v6-imagine">
            <div className="v6-imagine-copy">
              <p className="v6-mark">{home.imagineMark}</p>
              <h2 id="v6-imagine">{home.imagineTitle}</h2>
              <ul className="v6-checks">
                {home.imagine.map((line, i) => <li key={i} data-reveal><Check aria-hidden="true" /><span>{strongRest(line)}</span></li>)}
              </ul>
            </div>
            <div className="v6-reframe" data-reveal>
              {home.reframe.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
          </div>
        </section>

        <section className="v6-sec v6-sand" id="services" aria-labelledby="v6-services">
          <div className="v6-wrap">
            <p className="v6-mark v6-center">{home.servicesMark}</p>
            <h2 id="v6-services" className="v6-center-title">{home.servicesTitle}</h2>
            <div className="v6-feature" data-reveal>
              <img src={imageUrl("baby-floor")} alt="Divya coaching a parent on the floor with her baby" loading="lazy" style={{ objectPosition: "60% 42%" }} />
              <div className="v6-feature-body">
                <h3>{home.coaching.title}</h3>
                <p>{home.coaching.body}</p>
                <a href={versionPath(base, "/services")} className="v6-btn v6-btn-solid">{home.coaching.cta}</a>
              </div>
            </div>
            <p className="v6-tiles-label v6-center">{home.tilesLabel}</p>
            <div className="v6-cards">
              {home.tiles.map((t, i) => (
                <article key={t.title} className={`v6-card v6-card-${i}`} data-reveal>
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

        <section className="v6-sec" id="testimonials" aria-labelledby="v6-quotes">
          <div className="v6-wrap">
            <p className="v6-mark v6-center">{home.testimonialsMark}</p>
            <h2 id="v6-quotes" className="v6-center-title">{home.testimonialsTitle}</h2>
            <p className="v6-quotes-lead v6-center">{home.testimonialsLead}</p>
            <div className="v6-quotes">
              {home.quotes.map((q, i) => (
                <figure key={q.name} className={`v6-quote v6-quote-${i}`} data-reveal>
                  <blockquote>{q.text}</blockquote>
                  <figcaption><cite>{q.name}<span>{q.detail}</span></cite></figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="v6-sec v6-deep" id="about" aria-labelledby="v6-about">
          <div className="v6-wrap v6-about">
            <button type="button" className="v6-photo" onClick={() => setZoom(imageUrl("divya-portrait"))} aria-label="Enlarge photo of Divya">
              <img src={imageUrl("divya-portrait")} alt="Divya, conscious parenting coach" loading="lazy" style={{ objectPosition: "50% 22%" }} />
            </button>
            <div>
              <p className="v6-mark v6-on-dark" data-reveal>{home.aboutSplit.mark}</p>
              <h2 id="v6-about" className="v6-opener" data-reveal>{home.aboutSplit.opener}</h2>
              {home.aboutSplit.paras.map((p) => <p key={p.slice(0, 20)} data-reveal>{p}</p>)}
              <p className="v6-belief v6-on-dark" data-reveal>{home.aboutSplit.belief}</p>
              <p data-reveal>{home.aboutSplit.afterBelief}</p>
              <a href={versionPath(base, "/about")} className="v6-btn v6-btn-light" style={{ marginTop: 24 }} data-reveal>{home.aboutSplit.cta}</a>
            </div>
          </div>
        </section>

        <section className="v6-sec" aria-labelledby="v6-closing">
          <div className="v6-wrap v6-narrow v6-center">
            <h2 id="v6-closing" className="v6-center-title" style={{ marginInline: "auto" }}>{home.closing.title}</h2>
            <div style={{ marginTop: 18 }}>
              {home.closing.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
          </div>
        </section>

        <section className="v6-sec v6-sand" id="book" aria-labelledby="v6-book">
          <div className="v6-book" data-reveal>
            <p className="v6-mark v6-center">{home.book.mark}</p>
            <h2 id="v6-book">{home.book.title}</h2>
            <p className="v6-book-lead">{home.book.lead}</p>
            <a href={versionPath(base, "/contact#book")} className="v6-btn v6-btn-solid">{home.book.cta}</a>
          </div>
        </section>
      </main>
    </VersionShell>
  );
}
