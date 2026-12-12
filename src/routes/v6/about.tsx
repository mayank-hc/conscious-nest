import { createFileRoute } from "@tanstack/react-router";
import { V6About } from "@/versions/v6/about";
import { versionHead } from "@/versions/shell";

export const Route = createFileRoute("/v6/about")({
  head: () => versionHead("v6", "/about", "About Divya | Conscious Nest", "Meet Divya, a certified Conscious Parenting and Life Coach and working mother of two, helping working mothers stay calm, reconnect with their families and rediscover who they are.", "Hi, I'm Divya. I help working mothers stay calm in the chaos and build a home that feels connected and peaceful again."),
  component: V6About,
});
