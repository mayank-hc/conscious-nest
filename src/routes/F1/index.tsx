import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/F1/")({
  beforeLoad: ({ location }) => {
    throw redirect({ to: "/", search: true, hash: location.hash, statusCode: 301 });
  },
});
