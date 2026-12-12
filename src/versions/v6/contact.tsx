import type { FormEvent } from "react";
import { contact, imageUrl } from "@/versions/content";
import { PreviewHeader, PreviewFooter, useReveal, useLightbox, VersionShell } from "@/versions/shell";
import type { VersionId } from "@/versions/shell";
import { enquiryFields, useEnquiryForm } from "@/versions/form";

export function V6Contact({ version = "v6" }: { version?: VersionId }) {
  const revealRef = useReveal();
  const { setZoom, lightbox } = useLightbox();
  const form = useEnquiryForm();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    form.submit(event.currentTarget);
  }

  return (
    <VersionShell version={version} header={<PreviewHeader version={version} />} footer={<PreviewFooter version={version} />}>
      <main ref={revealRef} className="v6-main">
        {lightbox}

        <section className="v6-sec v6-contact-hero" aria-labelledby="v6-contact-title">
          <div className="v6-wrap v6-narrow v6-center">
            <p className="v6-mark v6-center">{contact.hero.mark}</p>
            <h1 id="v6-contact-title" className="v6-center-title" style={{ marginInline: "auto" }}>{contact.hero.title}</h1>
            <p className="v6-lede v6-center" style={{ marginInline: "auto" }}>{contact.hero.lead}</p>
            <p className="v6-hero-line">{contact.hero.heroLine}</p>
          </div>
        </section>

        <section className="v6-sec v6-sand" id="book" aria-label="Send a message">
          <div className="v6-wrap">
            <div className="v6-form-card" data-reveal>
              <p className="v6-mark">{contact.formIntro.mark}</p>
              <h2>{contact.formIntro.title}</h2>
              <p>{contact.formIntro.body}</p>
              <form className="v6-form" onSubmit={submit} noValidate>
                {enquiryFields("v6", form.errors)}
                <button type="submit" className="v6-btn v6-btn-solid">Send message</button>
              </form>
              {form.prepared ? (
                <div className="v6-thanks" role="status">
                  <p>{contact.thanks}</p>
                  <p className="v6-draft-note">{contact.draftNote} <a href={form.emailHref}>{contact.draftAgain}</a>.</p>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        <section className="v6-sec" aria-labelledby="v6-first">
          <div className="v6-wrap v6-battle">
            <button type="button" className="v6-photo v6-photo-tall" onClick={() => setZoom(imageUrl(contact.callIntro.image))} aria-label={`Enlarge photo: ${contact.callIntro.imageAlt}`}>
              <img src={imageUrl(contact.callIntro.image)} alt={contact.callIntro.imageAlt} loading="lazy" style={{ objectPosition: "58% 35%" }} />
            </button>
            <div className="v6-battle-copy">
              <p className="v6-mark">{contact.callIntro.mark}</p>
              <h2 id="v6-first">{contact.callIntro.title}</h2>
              {contact.callIntro.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
              <p className="v6-belief">{contact.callIntro.pull}</p>
              <a href="#book" className="v6-btn v6-btn-solid" style={{ marginTop: 22 }}>{contact.callIntro.cta}</a>
            </div>
          </div>
        </section>

        <section className="v6-sec v6-deep" aria-labelledby="v6-remind">
          <div className="v6-wrap v6-reminder">
            <div>
              <h2 id="v6-remind" style={{ color: "#fff" }}>{contact.reminder.title}</h2>
              {contact.reminder.paras.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            </div>
            <div>
              <h2 style={{ color: "#fff" }}>{contact.reachTitle}</h2>
              <ul className="v6-reach">
                {contact.reach.map((r) => <li key={r.strong}><strong>{r.strong}</strong> {r.rest}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section className="v6-sec" aria-label="Closing">
          <div className="v6-wrap">
            <p className="v6-closing-line">{contact.closingLine}</p>
          </div>
        </section>
      </main>
    </VersionShell>
  );
}
