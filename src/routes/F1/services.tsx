import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/F1/services")({
  beforeLoad: ({ location }) => {
    throw redirect({ to: "/services", search: true, hash: location.hash, statusCode: 301 });
  },
});
