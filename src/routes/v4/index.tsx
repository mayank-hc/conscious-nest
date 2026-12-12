import { createFileRoute } from "@tanstack/react-router";
import { V3Home } from "@/routes/v3/index";
import { versionHead } from "@/components/v3/layout";

export const Route = createFileRoute("/v4/")({
  head: () => versionHead("Conscious Nest V4 | Conscious Parenting Coaching", "A bright editorial approach to conscious parenting coaching for working mothers."),
  component: V3Home,
});
