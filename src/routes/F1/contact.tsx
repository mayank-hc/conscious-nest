import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/F1/contact")({
  beforeLoad: ({ location }) => {
    throw redirect({ to: "/contact", search: true, hash: location.hash, statusCode: 301 });
  },
});
