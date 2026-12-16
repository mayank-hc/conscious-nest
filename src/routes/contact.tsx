import { createFileRoute } from "@tanstack/react-router";
import { V2Page, v2Head } from "@/components/v2/v2-page";
import { v2Body, v2Description, v2Style, v2Title } from "@/components/v2/contact-html";

export const Route = createFileRoute("/contact")({
  head: () => v2Head(v2Title, v2Description),
  component: V2Contact,
});

function V2Contact() {
  return <V2Page directBooking style={v2Style} body={v2Body} withForm />;
}
