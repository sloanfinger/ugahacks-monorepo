import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterContextProvider,
} from "@tanstack/react-router";
import type { ReactNode } from "react";

/** Lets a story render links. The page it pretends to be on is the dashboard. */
export function StoryRouter({ children }: { children: ReactNode }) {
  const router = createRouter({
    routeTree: createRootRoute(),
    history: createMemoryHistory({
      initialEntries: ["/design/mybyte/dashboard"],
    }),
  });
  return (
    <RouterContextProvider router={router}>{children}</RouterContextProvider>
  );
}
