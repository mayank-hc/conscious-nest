import { Check, Clock } from "lucide-react";
import { home, imageUrl, strongRest } from "@/versions/content";
import { PreviewHeader, PreviewFooter, useReveal, useLightbox, VersionShell, versionPath } from "@/versions/shell";
import type { VersionId } from "@/versions/shell";

export function V3Home({ version = "v3" }: { version?: VersionId }) {
  const base = `/${version}`;
  const heroPhoto = imageUrl("divya-portrait");
  const revealRef = useReveal();
  const { setZoom, lightbox } = useLightbox();
  return (
    <VersionShell version={version} header={<PreviewHeader version={version} />} footer={<PreviewFooter version={version} />}>
      <main ref={revealRef} className="v3-main">
        {lightbox}

        <section className="v3-hero">
          <div className="v3-hero-text" data-reveal>
            <p className="v3-kicker">{home.hero.kicker}</p>
            <h1>{home.hero.title}</h1>
            <p className="v3-hero-sub">{home.hero.sub}</p>
            <div className="v3-hero-actions">
              <a href={home.hero.primaryHref} className="v3-btn v3-btn-solid">Learn more</a>
              <a href="#book" className="v3-btn v3-btn-line">Book a free discovery call</a>
            </div>
          </div>
          <button type="button" className="v3-hero-media" onClick={() => setZoom(heroPhoto)} aria-label="Enlarge portrait of Divya">
            <img src={heroPhoto} alt="Divya, conscious parenting coach" width={1718} height={2576} fetchPriority="high" style={{ objectPosition: "58% 32%" }} />
          </button>
          <ul className="v3-trust">
            {home.trust.map((t) => <li key={t}><Check aria-hidden="true" />{t}</li>)}
          </ul>
        </section>

        <section className="v3-sec" aria-labelledby="v3-sound">
          <div className="v3-sound">
            <div>
              <p className="v3-mark">{home.soundMark}</p>
              <h2 id="v3-sound">{home.soundTitle}</h2>
              <ul className="v3-signs">
                {home.signs.map((s) => (
                  <li key={s.strong} data-reveal>
                    <span className="v3-dot" aria-hidden="true"><Clock /></span>
                    <span><strong>{s.strong}</strong> {s.rest}</span>
                  </li>
                ))}
              </ul>
              <div className="v3-seen" data-reveal>
                {home.seen.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              </div>
              <a href="#book" className="v3-btn v3-btn-solid" style={{ marginTop: 26 }}>Book a free discovery call</a>
            </div>
            <div className="v3-sound-media">
              <button type="button" onClick={() => setZoom(imageUrl("baby-floor"))} aria-label="Enlarge photo: mother and child playing on the floor">
                <img src={imageUrl("baby-floor")} alt="Mother and child playing on the floor" loading="lazy" style={{ objectPosition: "55% 40%" }} />
              </button>
              <button type="button" onClick={() => setZoom(imageUrl("piggyback"))} aria-label="Enlarge photo: Divya with her daughter">
                <img src={imageUrl("piggyback")} alt="Divya with her daughter" loading="lazy" style={{ objectPosition: "50% 25%" }} />
              </button>
            </div>
          </div>
        </section>

        <section className="v3-sec v3-battle" id="approach" aria-labelledby="v3-battle-title">
          <div className="v3-battle-grid">
            <div data-reveal>
              <h2 id="v3-battle-title">{home.battle.title}</h2>
              <p className="v3-story">{home.battle.story}</p>
              <p className="v3-turn">{home.battle.turn}</p>
            </div>
            <aside className="v3-blueprint" data-reveal>
              <img src={imageUrl("beach-water")} alt="" loading="lazy" />
              <div>
                <p className="v3-bp-q">{home.battle.blueprintQ}</p>
                <h3>{home.battle.blueprintTitle}</h3>
                <p>{home.battle.blueprintBody}</p>
              </div>
            </aside>
          </div>
        </section>

        <section className="v3-sec v3-sand" aria-labelledby="v3-struggle">
          <p className="v3-mark v3-center">{home.struggleMark}</p>
          <h2 id="v3-struggle" className="v3-center-title">{home.struggleTitle}</h2>
          <div className="v3-struggles">
            {home.struggles.map((s) => (
              <article key={s.title} className="v3-struggle" data-reveal>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="v3-sec" aria-labelledby="v3-reg">
          <div className="v3-narrow">
            <p className="v3-mark v3-center">{home.regMark}</p>
            <h2 id="v3-reg" className="v3-center-title">{home.regTitle}</h2>
            <p className="v3-reg-sub">{home.regSub}</p>
            <div className="v3-compare">
              <div className="v3-compare-old" data-reveal>
                <h3>Most traditional parenting advice</h3>
                <ul>{home.oldWays.map((w, i) => <li key={i}>{strongRest(w)}</li>)}</ul>
              </div>
              <div className="v3-compare-new" data-reveal>
                <h3>Conscious parenting</h3>
                <ul>{home.newWays.map((w, i) => <li key={i}>{strongRest(w)}</li>)}</ul>
              </div>
            </div>
            <p className="v3-not-permissive" data-reveal>{home.notPermissive}</p>
            <div className="v3-shift" data-reveal>
              {home.shift.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
          </div>
        </section>

        <section className="v3-sec v3-sand" aria-labelledby="v3-imagine">
          <div className="v3-imagine">
            <div>
              <p className="v3-mark">{home.imagineMark}</p>
              <h2 id="v3-imagine">{home.imagineTitle}</h2>
              <ul className="v3-checks">
                {home.imagine.map((line, i) => <li key={i} data-reveal><Check aria-hidden="true" /><span>{strongRest(line)}</span></li>)}
              </ul>
            </div>
            <div className="v3-reframe" data-reveal>
              {home.reframe.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
          </div>
        </section>

        <section className="v3-sec" id="services" aria-labelledby="v3-services">
          <p className="v3-mark v3-center">{home.servicesMark}</p>
          <h2 id="v3-services" className="v3-center-title">{home.servicesTitle}</h2>
          <div className="v3-coaching" data-reveal>
            <img src={imageUrl("baby-floor")} alt="Divya coaching a parent on the floor with her baby" loading="lazy" style={{ objectPosition: "60% 42%" }} />
            <div>
              <h3>{home.coaching.title}</h3>
              <p>{home.coaching.body}</p>
              <a href={versionPath(base, "/services")} className="v3-btn v3-btn-solid">{home.coaching.cta}</a>
            </div>
          </div>
          <p className="v3-tiles-label">{home.tilesLabel}</p>
          <div className="v3-tiles">
            {home.tiles.map((t) => (
              <article key={t.title} className="v3-tile" data-reveal>
                <img src={imageUrl(t.image)} alt="" loading="lazy" />
                <div>
                  <h4>{t.title}</h4>
                  <p>{t.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="v3-sec v3-sand" id="testimonials" aria-labelledby="v3-quotes">
          <p className="v3-mark v3-center">{home.testimonialsMark}</p>
          <h2 id="v3-quotes" className="v3-center-title">{home.testimonialsTitle}</h2>
          <p className="v3-quotes-lead">{home.testimonialsLead}</p>
          <div className="v3-quotes">
            {home.quotes.map((q) => (
              <figure key={q.name} className="v3-quote" data-reveal>
                <blockquote>{q.text}</blockquote>
                <figcaption><cite>{q.name}<span>{q.detail}</span></cite></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="v3-sec" id="about" aria-labelledby="v3-about">
          <div className="v3-about">
            <button type="button" className="v3-portrait" onClick={() => setZoom(imageUrl("divya-portrait"))} aria-label="Enlarge photo of Divya">
              <img src={imageUrl("divya-portrait")} alt="Divya, conscious parenting coach" loading="lazy" style={{ objectPosition: "50% 22%" }} />
            </button>
            <div>
              <p className="v3-mark">{home.aboutSplit.mark}</p>
              <h2 id="v3-about" className="v3-opener">{home.aboutSplit.opener}</h2>
              {home.aboutSplit.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <p className="v3-belief">{home.aboutSplit.belief}</p>
              <p>{home.aboutSplit.afterBelief}</p>
              <a href={versionPath(base, "/about")} className="v3-btn v3-btn-solid" style={{ marginTop: 26 }}>{home.aboutSplit.cta}</a>
            </div>
          </div>
        </section>

        <section className="v3-closing" style={{ backgroundImage: `linear-gradient(180deg, rgba(15,60,62,.6), rgba(15,60,62,.78)), url(${imageUrl("beach-water")})` }} aria-labelledby="v3-closing-title">
          <h2 id="v3-closing-title">{home.closing.title}</h2>
          <div>
            {home.closing.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
        </section>

        <section className="v3-sec v3-sand" id="book" aria-labelledby="v3-book">
          <div className="v3-book" data-reveal>
            <p className="v3-mark v3-center">{home.book.mark}</p>
            <h2 id="v3-book">{home.book.title}</h2>
            <p className="v3-book-lead">{home.book.lead}</p>
            <a href={versionPath(base, "/contact#book")} className="v3-btn v3-btn-solid">{home.book.cta}</a>
          </div>
        </section>
      </main>
    </VersionShell>
  );
}
