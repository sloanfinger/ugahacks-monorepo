import {
  ChevronRightIcon,
  GraduationCapIcon,
  PencilIcon,
  TicketIcon,
} from "lucide-react";
import preview from "#.storybook/preview";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";

import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "./item";

const meta = preview.meta({
  title: "ui/Item",
  component: Item,
  tags: ["autodocs", "proposed"],
});

export default meta;

/** One row of a list, with a status at the end. */
export const Default = meta.story({
  render: () => (
    <ItemGroup>
      {[
        { name: "Alex River", note: "Shirt M · Diet: Vegetarian", in: false },
        { name: "Sky Vale", note: "Shirt S · Diet: None", in: true },
        { name: "Jordan Gale", note: "Shirt XL · Diet: Vegan", in: false },
      ].map((person) => (
        <Item key={person.name} asChild>
          <li>
            <ItemContent>
              <ItemTitle>{person.name}</ItemTitle>
              <ItemDescription>{person.note}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Badge variant={person.in ? "success" : "secondary"}>
                {person.in ? "Checked in" : "Registered"}
              </Badge>
            </ItemActions>
          </li>
        </Item>
      ))}
    </ItemGroup>
  ),
});

export const WithButton = meta.story({
  args: {
    children: (
      <>
        <ItemContent>
          <ItemTitle>jules@example.com</ItemTitle>
          <ItemDescription>Manage events · Record attendance</ItemDescription>
        </ItemContent>
        <ItemActions>
          <Button
            variant="outline"
            size="sm"
            aria-label="Edit jules@example.com"
          >
            <PencilIcon aria-hidden="true" />
            Edit
          </Button>
        </ItemActions>
      </>
    ),
  },
});

/** The dashboard's quick links. */
export const Links = meta.story({
  render: () => (
    <div className="grid gap-4 sm:grid-cols-2">
      <Item asChild variant="outline">
        <a href="#el">
          <ItemMedia>
            <GraduationCapIcon aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>EL progress</ItemTitle>
            <ItemDescription>6.75 h counted · 4.25 h pending</ItemDescription>
          </ItemContent>
          <ItemActions>
            <ChevronRightIcon aria-hidden="true" />
          </ItemActions>
        </a>
      </Item>
      <Item asChild variant="outline">
        <a href="#register">
          <ItemMedia>
            <TicketIcon aria-hidden="true" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Event registration</ItemTitle>
          </ItemContent>
          <ItemActions>
            <ChevronRightIcon aria-hidden="true" />
          </ItemActions>
        </a>
      </Item>
    </div>
  ),
});
