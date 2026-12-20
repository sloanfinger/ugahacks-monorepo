import { XIcon } from "lucide-react";
import { expect, screen, waitFor } from "storybook/test";
import preview from "#.storybook/preview";

import { Button } from "./button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "./sheet";

const meta = preview.meta({
  title: "ui/Sheet",
  component: Sheet,
  tags: ["autodocs", "proposed"],
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open the drawer</Button>
      </SheetTrigger>
      <SheetContent aria-describedby={undefined}>
        <div className="grid gap-4 p-7">
          <div className="flex items-center justify-between">
            <SheetTitle>MyByte</SheetTitle>
            <SheetClose asChild>
              <Button variant="ghost" size="icon" aria-label="Close">
                <XIcon aria-hidden="true" />
              </Button>
            </SheetClose>
          </div>
          <a href="#dashboard">Dashboard</a>
          <a href="#progress">EL progress</a>
        </div>
      </SheetContent>
    </Sheet>
  ),
});

export default meta;

/** Escape closes the drawer and returns to the button that opened it. */
export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open the drawer" });
    await userEvent.click(trigger);
    const drawer = await screen.findByRole("dialog", { name: "MyByte" });
    await waitFor(() =>
      expect(drawer.contains(document.activeElement)).toBe(true),
    );
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    await expect(trigger).toHaveFocus();
  },
});

export const Open = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(
      canvas.getByRole("button", { name: "Open the drawer" }),
    );
    const drawer = await screen.findByRole("dialog");
    // The accessibility check measures colors, so wait for the slide to end.
    await waitFor(() => expect(drawer.getAnimations()).toHaveLength(0));
  },
});
