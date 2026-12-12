import { contact, imageUrl } from "@/versions/content";
import { PreviewHeader, PreviewFooter, useReveal, useLightbox, VersionShell } from "@/versions/shell";
import type { VersionId } from "@/versions/shell";
import { enquiryFields, useEnquiryForm } from "@/versions/form";
import type { FormEvent } from "react";

export function V3Contact({ version = "v3" }: { version?: VersionId }) {
  const revealRef = useReveal();
  const { setZoom, lightbox } = useLightbox();
  const form = useEnquiryForm();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    form.submit(event.currentTarget);
  }

  return (
    <VersionShell version={version} header={<PreviewHeader version={version} />} footer={<PreviewFooter version={version} />}>
      <main ref={revealRef} className="v3-main">
        {lightbox}
        <section className="v3-sec v3-contact-hero" aria-labelledby="v3-contact-title">
          <p className="v3-mark v3-center">{contact.hero.mark}</p>
          <h1 id="v3-contact-title" className="v3-center-title">{contact.hero.title}</h1>
          <p className="v3-contact-lead">{contact.hero.lead}</p>
          <p className="v3-hero-line">{contact.hero.heroLine}</p>
        </section>

        <section className="v3-sec v3-sand" id="book" aria-label="Send a message">
          <div className="v3-form-card" data-reveal>
            <p className="v3-mark">{contact.formIntro.mark}</p>
            <h2>{contact.formIntro.title}</h2>
            <p>{contact.formIntro.body}</p>
            <form className="v3-form" onSubmit={submit} noValidate>
              {enquiryFields("v3", form.errors)}
              <button type="submit" className="v3-btn v3-btn-solid">Send message</button>
            </form>
            {form.prepared ? (
              <div className="v3-thanks" role="status">
                <p>{contact.thanks}</p>
                <p className="v3-draft-note">{contact.draftNote} <a href={form.emailHref}>{contact.draftAgain}</a>.</p>
              </div>
            ) : null}
          </div>
        </section>

        <section className="v3-sec" aria-labelledby="v3-first">
          <div className="v3-split">
            <button type="button" className="v3-photo" onClick={() => setZoom(imageUrl(contact.callIntro.image))} aria-label={`Enlarge photo: ${contact.callIntro.imageAlt}`}>
              <img src={imageUrl(contact.callIntro.image)} alt={contact.callIntro.imageAlt} loading="lazy" style={{ objectPosition: "58% 35%" }} />
            </button>
            <div>
              <p className="v3-mark">{contact.callIntro.mark}</p>
              <h2 id="v3-first">{contact.callIntro.title}</h2>
              {contact.callIntro.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <p className="v3-belief">{contact.callIntro.pull}</p>
              <a href="#book" className="v3-btn v3-btn-solid" style={{ marginTop: 24 }}>{contact.callIntro.cta}</a>
            </div>
          </div>
        </section>

        <section className="v3-sec" aria-labelledby="v3-remind">
          <div className="v3-reminder">
            <div className="v3-reminder-soft">
              <h2 id="v3-remind">{contact.reminder.title}</h2>
              {contact.reminder.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
            <div>
              <h2>{contact.reachTitle}</h2>
              <ul className="v3-reach">
                {contact.reach.map((r) => <li key={r.strong}><strong>{r.strong}</strong> {r.rest}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section className="v3-sec v3-sand" aria-label="Closing">
          <p className="v3-closing-line">{contact.closingLine}</p>
        </section>
      </main>
    </VersionShell>
  );
}
