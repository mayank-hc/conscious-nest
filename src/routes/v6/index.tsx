import { createFileRoute } from "@tanstack/react-router";
import { V3Home } from "@/routes/v3/index";
import { versionHead } from "@/components/v3/layout";

export const Route = createFileRoute("/v6/")({
  head: () => versionHead("Conscious Nest V6 | Conscious Parenting Coaching", "A modular modern-garden approach to conscious parenting coaching for working mothers."),
  component: V3Home,
});
