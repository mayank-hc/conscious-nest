import { useState, type FormEvent } from "react";
import { ArrowRight, CalendarDays, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export function enquiryEmail(data: FormData) {
  const read = (key: string) => { const value = data.get(key); return typeof value === "string" ? value.trim() : ""; };
  const body = `Name: ${read("name")}\nEmail: ${read("email")}\nWhatsApp: ${read("whatsapp")}\nChildren's ages: ${read("ages")}\nTopic: ${read("topic")}\n\n${read("message")}`;
  return `mailto:divya@consciousnest.co?subject=${encodeURIComponent("Conscious Nest enquiry")}&body=${encodeURIComponent(body)}`;
}

export function V2ContactForm() {
  const [prepared, setPrepared] = useState(false);
  const [emailHref, setEmailHref] = useState("mailto:divya@consciousnest.co");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const href = enquiryEmail(new FormData(event.currentTarget));
    setEmailHref(href);
    window.location.href = href;
    setPrepared(true);
  }
  return <>
    <form className="form" onSubmit={submit}>
      <div className="row2">
        <div className="field"><label htmlFor="v2-name">Name*</label><input id="v2-name" name="name" autoComplete="name" required /></div>
        <div className="field"><label htmlFor="v2-email">Email address*</label><input id="v2-email" name="email" type="email" autoComplete="email" required /></div>
      </div>
      <div className="row2">
        <div className="field"><label htmlFor="v2-whatsapp">WhatsApp number <span className="opt">(optional)</span></label><input id="v2-whatsapp" name="whatsapp" type="tel" autoComplete="tel" /></div>
        <div className="field"><label htmlFor="v2-ages">Ages of your children <span className="opt">(optional)</span></label><input id="v2-ages" name="ages" placeholder="e.g. 3 and 12" /></div>
      </div>
      <div className="field"><fieldset><legend>What would you like to connect about?</legend><div className="chips">
        <label><input type="radio" name="topic" value="1:1 Conscious Parenting Coaching" />1:1 Conscious Parenting Coaching</label>
        <label><input type="radio" name="topic" value="I have a question" />I have a question</label>
        <label><input type="radio" name="topic" value="I'm not quite sure yet" />I'm not quite sure yet</label>
      </div></fieldset></div>
      <div className="field"><label htmlFor="v2-message">What's on your mind?</label><textarea id="v2-message" name="message" /></div>
      <Button type="submit" className="v2-email-button">Send message <ArrowRight /></Button>
      <p className="v2-form-note">Opens your email app. Your message is sent only when you send the email.</p>
    </form>
    {prepared ? <div className="v2-email-status" role="status"><Mail aria-hidden="true" /><p>Your email draft is ready. Please send it from your email app.</p><a href={emailHref}>Open the draft again</a></div> : null}
  </>;
}

export function V2Booking() {
  return <div className="v2-booking-invite">
    <CalendarDays aria-hidden="true" />
    <strong>Let's find a time to talk.</strong>
    <p>Email Divya to arrange your free 20-minute discovery call.</p>
    <Button asChild><a href="mailto:divya@consciousnest.co?subject=Free%2020-minute%20discovery%20call">Request a call <ArrowRight /></a></Button>
  </div>;
}
