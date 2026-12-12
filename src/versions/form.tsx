import { useState, type ReactNode } from "react";
import { email } from "@/components/versions/content";

export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function enquiryEmailBody(data: FormData) {
  const read = (key: string) => {
    const value = data.get(key);
    return typeof value === "string" ? value.trim() : "";
  };
  return `Name: ${read("name")}\nEmail: ${read("email")}\nWhatsApp: ${read("whatsapp")}\nChildren's ages: ${read("ages")}\nTopic: ${read("topic")}\n\n${read("message")}`;
}

export function enquiryEmailHref(data: FormData) {
  return `mailto:${email}?subject=${encodeURIComponent("Conscious Nest enquiry")}&body=${encodeURIComponent(enquiryEmailBody(data))}`;
}

export type EnquiryFields = {
  name?: string;
  email?: string;
};

export function useEnquiryForm() {
  const [errors, setErrors] = useState<EnquiryFields>({});
  const [prepared, setPrepared] = useState(false);
  const [emailHref, setEmailHref] = useState(`mailto:${email}`);

  function submit(form: HTMLFormElement) {
    const data = new FormData(form);
    const read = (key: string) => {
      const value = data.get(key);
      return typeof value === "string" ? value.trim() : "";
    };
    const next: EnquiryFields = {};
    if (!read("name")) next.name = "Enter your name.";
    if (!emailPattern.test(read("email"))) next.email = "Enter a valid email address, like name@example.com.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    const href = enquiryEmailHref(data);
    setEmailHref(href);
    window.location.href = href;
    setPrepared(true);
  }

  return { errors, prepared, emailHref, submit };
}

export function enquiryFields(
  prefix: string,
  errors: EnquiryFields,
): ReactNode {
  const id = (name: string) => `${prefix}-${name}`;
  return (
    <>
      <div className="pv-row2">
        <div className="pv-field">
          <label htmlFor={id("name")}>Name*</label>
          <input id={id("name")} name="name" type="text" autoComplete="name" required aria-invalid={errors.name ? true : undefined} aria-describedby={errors.name ? `${id("name")}-err` : undefined} />
          {errors.name ? <p className="pv-err" id={`${id("name")}-err`}>{errors.name}</p> : null}
        </div>
        <div className="pv-field">
          <label htmlFor={id("email")}>Email address*</label>
          <input id={id("email")} name="email" type="email" autoComplete="email" required aria-invalid={errors.email ? true : undefined} aria-describedby={errors.email ? `${id("email")}-err` : undefined} />
          {errors.email ? <p className="pv-err" id={`${id("email")}-err`}>{errors.email}</p> : null}
        </div>
      </div>
      <div className="pv-row2">
        <div className="pv-field">
          <label htmlFor={id("whatsapp")}>WhatsApp number <span className="pv-opt">(optional)</span></label>
          <input id={id("whatsapp")} name="whatsapp" type="tel" autoComplete="tel" />
        </div>
        <div className="pv-field">
          <label htmlFor={id("ages")}>Ages of your children <span className="pv-opt">(optional)</span></label>
          <input id={id("ages")} name="ages" type="text" placeholder="e.g. 3 and 12" />
        </div>
      </div>
      <div className="pv-field">
        <fieldset>
          <legend>What would you like to connect about?</legend>
          <div className="pv-chips">
            <label><input type="radio" name="topic" value="1:1 Conscious Parenting Coaching" /> 1:1 Conscious Parenting Coaching</label>
            <label><input type="radio" name="topic" value="I have a question" /> I have a question</label>
            <label><input type="radio" name="topic" value="I'm not quite sure yet" /> I'm not quite sure yet</label>
          </div>
        </fieldset>
      </div>
      <div className="pv-field">
        <label htmlFor={id("message")}>What's on your mind?</label>
        <textarea id={id("message")} name="message" />
      </div>
    </>
  );
}
