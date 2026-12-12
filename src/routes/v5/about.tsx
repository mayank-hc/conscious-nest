import { createFileRoute } from "@tanstack/react-router";
import { V3About } from "@/routes/v3/about";
import { versionHead } from "@/components/v3/layout";

export const Route = createFileRoute("/v5/about")({
  head: () => versionHead("About Divya | Conscious Nest V5", "Meet Divya, a certified Conscious Parenting and Life Coach and working mother of two."),
  component: V3About,
});
