import { createFileRoute } from "@tanstack/react-router";
import { V3Services } from "@/routes/v3/services";
import { versionHead } from "@/components/v3/layout";

export const Route = createFileRoute("/v4/services")({
  head: () => versionHead("1:1 Coaching | Conscious Nest V4", "A personalised conscious parenting coaching space for working mothers."),
  component: V3Services,
});
