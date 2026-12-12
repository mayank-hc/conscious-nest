import type { FormEvent } from "react";
import { contact, imageUrl } from "@/versions/content";
import { PreviewHeader, PreviewFooter, useReveal, useLightbox, VersionShell } from "@/versions/shell";
import type { VersionId } from "@/versions/shell";
import { enquiryFields, useEnquiryForm } from "@/versions/form";

export function V4Contact({ version = "v4" }: { version?: VersionId }) {
  const revealRef = useReveal();
  const { setZoom, lightbox } = useLightbox();
  const form = useEnquiryForm();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    form.submit(event.currentTarget);
  }

  return (
    <VersionShell version={version} header={<PreviewHeader version={version} />} footer={<PreviewFooter version={version} />}>
      <main ref={revealRef} className="v4-main">
        {lightbox}

        <section className="v4-hero v4-contact-hero">
          <p className="v4-kicker" data-reveal>{contact.hero.mark}</p>
          <h1 data-reveal>{contact.hero.title}</h1>
          <p className="v4-hero-sub" data-reveal>{contact.hero.lead}</p>
          <p className="v4-hero-line" data-reveal>{contact.hero.heroLine}</p>
        </section>

        <section className="v4-sec" id="book" aria-label="Send a message">
          <div className="v4-wrap">
            <div className="v4-form-card" data-reveal>
              <p className="v4-mark">{contact.formIntro.mark}</p>
              <h2>{contact.formIntro.title}</h2>
              <p>{contact.formIntro.body}</p>
              <form className="v4-form" onSubmit={submit} noValidate>
                {enquiryFields("v4", form.errors)}
                <button type="submit" className="v4-btn v4-btn-solid">Send message</button>
              </form>
              {form.prepared ? (
                <div className="v4-thanks" role="status">
                  <p>{contact.thanks}</p>
                  <p className="v4-draft-note">{contact.draftNote} <a href={form.emailHref}>{contact.draftAgain}</a>.</p>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        <section className="v4-sec v4-teal" aria-labelledby="v4-first">
          <div className="v4-wrap v4-story-split">
            <button type="button" className="v4-story-photo" onClick={() => setZoom(imageUrl(contact.callIntro.image))} aria-label={`Enlarge photo: ${contact.callIntro.imageAlt}`}>
              <img src={imageUrl(contact.callIntro.image)} alt={contact.callIntro.imageAlt} loading="lazy" style={{ objectPosition: "58% 35%" }} />
            </button>
            <div>
              <p className="v4-mark v4-on-dark">{contact.callIntro.mark}</p>
              <h2 id="v4-first" style={{ color: "#fff" }}>{contact.callIntro.title}</h2>
              {contact.callIntro.paras.map((p) => <p key={p.slice(0, 20)} style={{ color: "rgba(255,255,255,.9)" }}>{p}</p>)}
              <p className="v4-belief v4-on-dark">{contact.callIntro.pull}</p>
              <a href="#book" className="v4-btn v4-btn-light" style={{ marginTop: 22 }}>{contact.callIntro.cta}</a>
            </div>
          </div>
        </section>

        <section className="v4-sec v4-sand" aria-labelledby="v4-remind">
          <div className="v4-wrap v4-reminder">
            <div className="v4-reminder-soft">
              <h2 id="v4-remind">{contact.reminder.title}</h2>
              {contact.reminder.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
            <div className="v4-reach-card">
              <h2>{contact.reachTitle}</h2>
              <ul className="v4-reach">
                {contact.reach.map((r) => <li key={r.strong}><strong>{r.strong}</strong> {r.rest}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section className="v4-sec" aria-label="Closing">
          <div className="v4-wrap">
            <p className="v4-closing-line">{contact.closingLine}</p>
          </div>
        </section>
      </main>
    </VersionShell>
  );
}
