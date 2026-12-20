import { createFileRoute, redirect } from "@tanstack/react-router";

// Until the homepage is ported, the MyByte example is the only page.
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({
      to: "/design/mybyte/$page",
      params: { page: "dashboard" },
    });
  },
});
