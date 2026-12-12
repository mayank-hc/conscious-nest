import { createFileRoute } from "@tanstack/react-router";
import { V3Contact } from "@/routes/v3/contact";
import { versionHead } from "@/components/v3/layout";

export const Route = createFileRoute("/v4/contact")({
  head: () => versionHead("Contact | Conscious Nest V4", "Book a free 20-minute discovery call or begin a conversation with Divya."),
  component: V3Contact,
});
