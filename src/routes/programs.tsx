import { createFileRoute, redirect } from "@tanstack/react-router";

// Old path kept as a permanent redirect to the Services page.
export const Route = createFileRoute("/programs")({
  beforeLoad: () => {
    throw redirect({ to: "/services", statusCode: 301 });
  },
});
