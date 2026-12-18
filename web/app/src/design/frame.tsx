import { Link } from "@tanstack/react-router";
import { ArrowUpRightIcon } from "lucide-react";
import type { ReactNode } from "react";
import { SiteFooter } from "~/components/site-footer";
import { SiteHeader } from "~/components/site-header";
import { Button } from "~/components/ui/button";
import { footerGroups, headerLinks } from "./navigation";

/** The real header and footer, with links to the parts of the reference. */
export function DesignFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader
        links={headerLinks}
        action={
          <Button asChild size="sm">
            <Link to="/design/mybyte/$page" params={{ page: "dashboard" }}>
              MyByte
              <ArrowUpRightIcon />
            </Link>
          </Button>
        }
      />
      {children}
      <SiteFooter groups={footerGroups} />
    </>
  );
}
