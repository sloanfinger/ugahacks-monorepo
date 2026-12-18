import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowRightIcon,
  ChevronRightIcon,
  GraduationCapIcon,
  UserRoundIcon,
} from "lucide-react";
import { useState } from "react";
import { MyByteLayout } from "~/components/mybyte-layout";
import { Page, PageHeading } from "~/components/page";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { DesignFrame } from "~/design/frame";
import {
  examplePages,
  isExamplePage,
  personalLinks,
  workspaceLinks,
} from "~/design/navigation";

export const Route = createFileRoute("/design/mybyte/$page")({
  loader: ({ params }) => {
    if (!isExamplePage(params.page)) throw notFound();
    return { title: examplePages[params.page] };
  },
  head: ({ loaderData }) => ({
    meta: [{ title: `${loaderData?.title ?? "MyByte"} example | UGAHacks` }],
  }),
  component: MyByteExample,
});

const organizations = ["Robotics Club", "UGAHacks"];

function MyByteExample() {
  const { title } = Route.useLoaderData();
  const navigate = Route.useNavigate();
  const [organization, setOrganization] = useState("Robotics Club");
  return (
    <DesignFrame>
      <MyByteLayout
        navigation={{
          personal: personalLinks,
          onSignOut: () => void navigate({ to: "/design" }),
          workspace: {
            organizations,
            current: organization,
            onChange: setOrganization,
            links: workspaceLinks,
          },
        }}
      >
        <Page>
          <PageHeading>{title}</PageHeading>
          <div className="grid gap-panels">
            <Card variant="brand">
              <CardHeader>
                <CardTitle>The MyByte frame</CardTitle>
                <CardDescription>
                  Every signed-in page keeps the site header and adds this
                  sidebar. On a phone, the sidebar opens as a drawer.
                </CardDescription>
              </CardHeader>
              <CardFooter>
                <Button asChild variant="inverted">
                  <Link to="/design" activeOptions={{ exact: true }}>
                    Back to the design system
                    <ArrowRightIcon />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  page: "el",
                  label: "EL progress",
                  note: "6.75 h counted, 4.25 h pending",
                  Icon: GraduationCapIcon,
                },
                {
                  page: "profile",
                  label: "My profile",
                  note: "Sample account",
                  Icon: UserRoundIcon,
                },
              ].map(({ page, label, note, Icon }) => (
                <Link
                  key={page}
                  to="/design/mybyte/$page"
                  params={{ page }}
                  className="flex items-center gap-3.5 rounded-md border bg-card p-5.5 font-medium hover:bg-accent"
                >
                  <Icon aria-hidden="true" className="size-6 shrink-0" />
                  <span>
                    {label}
                    <span className="block text-caption font-normal text-muted-foreground">
                      {note}
                    </span>
                  </span>
                  <ChevronRightIcon
                    aria-hidden="true"
                    className="ml-auto size-6 shrink-0"
                  />
                </Link>
              ))}
            </div>
          </div>
        </Page>
      </MyByteLayout>
    </DesignFrame>
  );
}
