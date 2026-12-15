import { useEffect, useRef } from "react";

export function enquiryEmail(data: FormData) {
  const read = (key: string) => { const value = data.get(key); return typeof value === "string" ? value.trim() : ""; };
  const body = `Name: ${read("name")}\nEmail: ${read("email")}\nWhatsApp: ${read("whatsapp")}\nChildren's ages: ${read("ages")}\nTopic: ${read("topic")}\n\n${read("message")}`;
  return `mailto:divya@consciousnest.co?subject=${encodeURIComponent("Conscious Nest enquiry")}&body=${encodeURIComponent(body)}`;
}

const GHL_EMBED_SCRIPT = "https://link.msgsndr.com/js/form_embed.js";

export function V2ContactForm() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (!host.querySelector("iframe")) {
      const iframe = document.createElement("iframe");
      iframe.src = "https://api.leadconnectorhq.com/widget/form/q6AdaHrllkuqDZSh7pQL";
      iframe.style.width = "100%";
      iframe.style.height = "730px";
      iframe.style.border = "none";
      iframe.style.borderRadius = "12px";
      iframe.id = "inline-q6AdaHrllkuqDZSh7pQL";
      iframe.setAttribute("data-layout", "{'id':'INLINE'}");
      iframe.setAttribute("data-trigger-type", "alwaysShow");
      iframe.setAttribute("data-trigger-value", "");
      iframe.setAttribute("data-activation-type", "alwaysActivated");
      iframe.setAttribute("data-activation-value", "");
      iframe.setAttribute("data-deactivation-type", "neverDeactivate");
      iframe.setAttribute("data-deactivation-value", "");
      iframe.setAttribute("data-form-name", "Consciousness Website Contact Page Form");
      iframe.setAttribute("data-height", "730");
      iframe.setAttribute("data-layout-iframe-id", "inline-q6AdaHrllkuqDZSh7pQL");
      iframe.setAttribute("data-form-id", "q6AdaHrllkuqDZSh7pQL");
      iframe.setAttribute("data-cookie-consent", "true");
      iframe.setAttribute("data-cookie-consent-provider", "auto");
      iframe.title = "Consciousness Website Contact Page Form";
      host.appendChild(iframe);
    }

    if (!document.querySelector(`script[src="${GHL_EMBED_SCRIPT}"]`)) {
      const script = document.createElement("script");
      script.src = GHL_EMBED_SCRIPT;
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div
      ref={hostRef}
      style={{ width: "100%", minHeight: "730px", borderRadius: "12px", overflow: "hidden" }}
    />
  );
}
