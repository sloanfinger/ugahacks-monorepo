import {
  createRootRoute,
  HeadContent,
  Link,
  Outlet,
} from "@tanstack/react-router";
import { Page, PageHeading } from "~/components/page";
import { Button } from "~/components/ui/button";

export const Route = createRootRoute({
  component: () => (
    <>
      <HeadContent />
      <Outlet />
    </>
  ),
  notFoundComponent: () => (
    <Page width="narrow">
      <PageHeading>Page not found</PageHeading>
      <p className="mb-8 text-muted-foreground">
        This address has no page. It may have moved.
      </p>
      <Button asChild>
        <Link to="/">Go to the homepage</Link>
      </Button>
    </Page>
  ),
});
