import { createFileRoute } from "@tanstack/react-router";
import { V3Contact } from "@/routes/v3/contact";
import { versionHead } from "@/components/v3/layout";

export const Route = createFileRoute("/v5/contact")({
  head: () => versionHead("Contact | Conscious Nest V5", "Book a free 20-minute discovery call or begin a conversation with Divya."),
  component: V3Contact,
});
