import { createFileRoute } from "@tanstack/react-router";
import { V5Contact } from "@/versions/v5/contact";
import { versionHead } from "@/versions/shell";

export const Route = createFileRoute("/v5/contact")({
  head: () => versionHead("v5", "/contact", "Contact | Conscious Nest", "Book a free 20-minute discovery call with Divya, or send a message. You don't need to have all the answers. Just bring yourself as you are.", "Book a free 20-minute discovery call with Divya, or send a message."),
  component: V5Contact,
});
