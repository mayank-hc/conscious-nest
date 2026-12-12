import type { FormEvent } from "react";
import { contact, imageUrl } from "@/versions/content";
import { PreviewHeader, PreviewFooter, useReveal, useLightbox, VersionShell } from "@/versions/shell";
import type { VersionId } from "@/versions/shell";
import { enquiryFields, useEnquiryForm } from "@/versions/form";

export function V5Contact({ version = "v5" }: { version?: VersionId }) {
  const revealRef = useReveal();
  const { setZoom, lightbox } = useLightbox();
  const form = useEnquiryForm();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    form.submit(event.currentTarget);
  }

  return (
    <VersionShell version={version} header={<PreviewHeader version={version} />} footer={<PreviewFooter version={version} />}>
      <main ref={revealRef} className="v5-main">
        {lightbox}

        <section className="v5-sec v5-contact-hero" aria-labelledby="v5-contact-title">
          <div className="v5-wrap v5-narrow v5-center">
            <p className="v5-mark v5-center">{contact.hero.mark}</p>
            <h1 id="v5-contact-title" className="v5-center-title" style={{ marginInline: "auto" }}>{contact.hero.title}</h1>
            <p className="v5-lede v5-center" style={{ marginInline: "auto" }}>{contact.hero.lead}</p>
            <p className="v5-hero-line">{contact.hero.heroLine}</p>
          </div>
        </section>

        <section className="v5-sec v5-sand" id="book" aria-label="Send a message">
          <div className="v5-wrap">
            <div className="v5-form-card" data-reveal>
              <p className="v5-mark">{contact.formIntro.mark}</p>
              <h2>{contact.formIntro.title}</h2>
              <p>{contact.formIntro.body}</p>
              <form className="v5-form" onSubmit={submit} noValidate>
                {enquiryFields("v5", form.errors)}
                <button type="submit" className="v5-btn v5-btn-solid">Send message</button>
              </form>
              {form.prepared ? (
                <div className="v5-thanks" role="status">
                  <p>{contact.thanks}</p>
                  <p className="v5-draft-note">{contact.draftNote} <a href={form.emailHref}>{contact.draftAgain}</a>.</p>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        <section className="v5-sec" aria-labelledby="v5-first">
          <div className="v5-wrap v5-mirror">
            <button type="button" className="v5-arch" onClick={() => setZoom(imageUrl(contact.callIntro.image))} aria-label={`Enlarge photo: ${contact.callIntro.imageAlt}`}>
              <img src={imageUrl(contact.callIntro.image)} alt={contact.callIntro.imageAlt} loading="lazy" style={{ objectPosition: "58% 35%" }} />
            </button>
            <div>
              <p className="v5-mark">{contact.callIntro.mark}</p>
              <h2 id="v5-first">{contact.callIntro.title}</h2>
              {contact.callIntro.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <p className="v5-belief">{contact.callIntro.pull}</p>
              <a href="#book" className="v5-btn v5-btn-solid" style={{ marginTop: 22 }}>{contact.callIntro.cta}</a>
            </div>
          </div>
        </section>

        <section className="v5-sec v5-teal" aria-labelledby="v5-remind">
          <div className="v5-wrap v5-reminder">
            <div>
              <h2 id="v5-remind" style={{ color: "#fff" }}>{contact.reminder.title}</h2>
              {contact.reminder.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
            <div>
              <h2 style={{ color: "#fff" }}>{contact.reachTitle}</h2>
              <ul className="v5-reach">
                {contact.reach.map((r) => <li key={r.strong}><strong>{r.strong}</strong> {r.rest}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section className="v5-sec" aria-label="Closing">
          <div className="v5-wrap">
            <p className="v5-closing-line">{contact.closingLine}</p>
          </div>
        </section>
      </main>
    </VersionShell>
  );
}
