import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/F1/about")({
  beforeLoad: ({ location }) => {
    throw redirect({ to: "/about", search: true, hash: location.hash, statusCode: 301 });
  },
});
