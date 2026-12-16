import { createFileRoute } from "@tanstack/react-router";
import { V2Page, v2Head } from "@/components/v2/v2-page";
import { v2Body, v2Description, v2Style, v2Title } from "@/components/v2/services-html";

export const Route = createFileRoute("/v2/services")({
  head: () => v2Head(v2Title, v2Description, "/services"),
  component: V2Services,
});

function V2Services() {
  return <V2Page style={v2Style} body={v2Body} />;
}
