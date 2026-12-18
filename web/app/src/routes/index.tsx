import { createFileRoute, redirect } from "@tanstack/react-router";

// Until the homepage is ported, the design system is the only page.
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/design" });
  },
});
