import { createFileRoute } from "@tanstack/react-router";
import { F1Page, f1Head } from "@/components/f1/f1-page";
import { f1Body, f1Description, f1Style, f1Title } from "@/components/f1/contact-html";

export const Route = createFileRoute("/contact")({
  head: () => f1Head(f1Title, f1Description, "/contact"),
  component: F1Contact,
});

function F1Contact() {
  return <F1Page style={f1Style} body={f1Body} page="contact" withForm />;
}
