import { createFileRoute } from "@tanstack/react-router";
import { V3Home } from "@/versions/v3/home";
import { versionHead } from "@/versions/shell";

export const Route = createFileRoute("/v3/")({
  head: () => versionHead("v3", "", "Conscious Nest | Conscious Parenting Coaching", "Conscious parenting coaching for working mothers. Find the pause between trigger and reaction, and stay calm, close and connected, even on your busiest weeks.", "Raise connected kids without quitting your career. Book a free 20-minute discovery call with Divya."),
  component: V3Home,
});
