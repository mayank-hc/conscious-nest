import { createFileRoute } from "@tanstack/react-router";
import { V3Home } from "@/routes/v3/index";
import { versionHead } from "@/components/v3/layout";

export const Route = createFileRoute("/v5/")({
  head: () => versionHead("Conscious Nest V5 | Conscious Parenting Coaching", "An immersive coaching studio for working mothers seeking calm, closeness and connection."),
  component: V3Home,
});
