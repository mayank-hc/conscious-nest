import { useEffect } from "react";

export function enquiryEmail(data: FormData) {
  const read = (key: string) => { const value = data.get(key); return typeof value === "string" ? value.trim() : ""; };
  const body = `Name: ${read("name")}\nEmail: ${read("email")}\nWhatsApp: ${read("whatsapp")}\nChildren's ages: ${read("ages")}\nTopic: ${read("topic")}\n\n${read("message")}`;
  return `mailto:divya@consciousnest.co?subject=${encodeURIComponent("Conscious Nest enquiry")}&body=${encodeURIComponent(body)}`;
}

const GHL_EMBED_SCRIPT = "https://link.msgsndr.com/js/form_embed.js";

export function V2ContactForm() {
  useEffect(() => {
    if (document.querySelector(`script[src="${GHL_EMBED_SCRIPT}"]`)) return;
    const script = document.createElement("script");
    script.src = GHL_EMBED_SCRIPT;
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div style={{ width: "100%", minHeight: "730px", borderRadius: "12px", overflow: "hidden" }}>
      <iframe
        src="https://api.leadconnectorhq.com/widget/form/q6AdaHrllkuqDZSh7pQL"
        sandbox="allow-scripts allow-forms allow-same-origin allow-popups"
        style={{ width: "100%", height: "730px", border: "none", borderRadius: "12px" }}
        id="inline-q6AdaHrllkuqDZSh7pQL"
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name="Consciousness Website Contact Page Form"
        data-height="730"
        data-layout-iframe-id="inline-q6AdaHrllkuqDZSh7pQL"
        data-form-id="q6AdaHrllkuqDZSh7pQL"
        data-cookie-consent="true"
        data-cookie-consent-provider="auto"
        title="Consciousness Website Contact Page Form"
      />
    </div>
  );
}


