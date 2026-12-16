import { createFileRoute } from "@tanstack/react-router";
import { V2Page, v2Head } from "@/components/v2/v2-page";
import { v2Body, v2Description, v2Style, v2Title } from "@/components/v2/about-html";

export const Route = createFileRoute("/about")({
  head: () => v2Head(v2Title, v2Description),
  component: V2About,
});

function V2About() {
  return <V2Page directBooking style={v2Style} body={v2Body} />;
}
