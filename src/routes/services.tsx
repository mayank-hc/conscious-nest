import { createFileRoute } from "@tanstack/react-router";
import { F1Page, f1Head } from "@/components/f1/f1-page";
import { f1Body, f1Description, f1Style, f1Title } from "@/components/f1/services-html";

export const Route = createFileRoute("/services")({
  head: () => f1Head(f1Title, f1Description, "/services"),
  component: F1Services,
});

function F1Services() {
  return <F1Page style={f1Style} body={f1Body} page="services" />;
}
