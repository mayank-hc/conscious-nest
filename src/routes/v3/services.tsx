import { createFileRoute } from "@tanstack/react-router";
import { V3Services } from "@/versions/v3/services";
import { versionHead } from "@/versions/shell";

export const Route = createFileRoute("/v3/services")({
  head: () => versionHead("v3", "/services", "1:1 Coaching | Conscious Nest", "1:1 Conscious Parenting Coaching for working mothers. A personalised space to pause, reflect and explore what lies beneath your parenting patterns.", "Not to become a perfect parent, but to become a more conscious one. Book a free discovery call."),
  component: V3Services,
});
