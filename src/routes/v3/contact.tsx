import { createFileRoute } from "@tanstack/react-router";
import { V3Contact } from "@/versions/v3/contact";
import { versionHead } from "@/versions/shell";

export const Route = createFileRoute("/v3/contact")({
  head: () => versionHead("v3", "/contact", "Contact | Conscious Nest", "Book a free 20-minute discovery call with Divya, or send a message. You don't need to have all the answers. Just bring yourself as you are.", "Book a free 20-minute discovery call with Divya, or send a message."),
  component: V3Contact,
});
