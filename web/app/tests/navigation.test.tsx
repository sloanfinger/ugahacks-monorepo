import {
  createMemoryHistory,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import { routeTree } from "~/routeTree.gen";

// jsdom loads no stylesheet, so these tests cover behavior, not which layout shows.
async function open(path: string) {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  render(<RouterProvider router={router} />);
  await screen.findByRole("main");
  return { router, user: userEvent.setup() };
}

test("the homepage address leads to the design system for now", async () => {
  const { router } = await open("/");
  expect(router.state.location.pathname).toBe("/design");
});

test("an unknown page says so", async () => {
  await open("/design/mybyte/nope");
  screen.getByRole("heading", { name: "Page not found" });
});

test("Tab goes from the open menu's button through its links, and Escape returns", async () => {
  const { user } = await open("/design");
  const button = screen.getByRole("button", { name: "Menu" });
  expect(button.getAttribute("aria-expanded")).toBe("false");
  button.focus();
  await user.keyboard("{Enter}");
  const menu = screen.getByRole("navigation", { name: "Main" });
  for (const link of within(menu).getAllByRole("link")) {
    await user.tab();
    expect(document.activeElement).toBe(link);
    expect(button.getAttribute("aria-expanded")).toBe("true");
  }
  await user.keyboard("{Escape}");
  expect(button.getAttribute("aria-expanded")).toBe("false");
  expect(document.activeElement).toBe(button);
});

test("leaving the header closes its menu", async () => {
  const { user } = await open("/design");
  const button = screen.getByRole("button", { name: "Menu" });
  await user.click(button);
  expect(button.getAttribute("aria-expanded")).toBe("true");
  screen.getByRole("textbox", { name: "Event name" }).focus();
  await waitFor(() =>
    expect(button.getAttribute("aria-expanded")).toBe("false"),
  );
});

test("the drawer traps focus, and Escape returns to its button", async () => {
  const { user } = await open("/design/mybyte/dashboard");
  const trigger = screen.getByRole("button", { name: "MyByte navigation" });
  await user.click(trigger);
  const drawer = await screen.findByRole("dialog", { name: "MyByte" });
  for (let step = 0; step < 12; step++) {
    await user.tab();
    expect(drawer.contains(document.activeElement)).toBe(true);
  }
  await user.keyboard("{Escape}");
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(document.activeElement).toBe(trigger);
});

test("the drawer gives way to the sidebar when the window grows", async () => {
  const { user } = await open("/design/mybyte/el");
  await user.click(screen.getByRole("button", { name: "MyByte navigation" }));
  await screen.findByRole("dialog");
  const query = Object.assign(window.matchMedia(""), { matches: true });
  query.dispatchEvent(new Event("change"));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  const sidebar = screen.getByRole("navigation", { name: "MyByte" });
  expect(document.activeElement).toBe(
    within(sidebar).getByRole("link", { name: "EL progress" }),
  );
});

test("a drawer link changes the page, closes the drawer and marks the page", async () => {
  const { router, user } = await open("/design/mybyte/dashboard");
  await user.click(screen.getByRole("button", { name: "MyByte navigation" }));
  const drawer = await screen.findByRole("dialog");
  await user.click(within(drawer).getByRole("link", { name: "EL progress" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(router.state.location.pathname).toBe("/design/mybyte/el");
  const sidebar = screen.getByRole("navigation", { name: "MyByte" });
  const current = within(sidebar)
    .getAllByRole("link")
    .filter((link) => link.getAttribute("aria-current") === "page");
  expect(current.map((link) => link.textContent)).toEqual(["EL progress"]);
});

test.each([
  ["/design", 0],
  ["/design#type", 2],
  ["/design/mybyte/profile", 2],
])(
  "at %s, only links to that address are marked current",
  async (path, count) => {
    await open(path);
    const current = screen
      .getAllByRole("link")
      .filter((link) => link.hasAttribute("aria-current"));
    expect(current.map((link) => link.getAttribute("href"))).toEqual(
      Array(count).fill(path),
    );
  },
);

test("the view switch changes with a click or an arrow key", async () => {
  const { user } = await open("/design");
  const all = screen.getByRole("radio", { name: "All clubs" });
  await user.click(all);
  expect(all.getAttribute("aria-checked")).toBe("true");
  await user.click(screen.getByRole("radio", { name: "Needs action" }));
  expect(all.getAttribute("aria-checked")).toBe("false");
  // Radix moves focus just after the key goes down, so hold it as a person would.
  await user.keyboard("{ArrowLeft>}");
  await waitFor(() => expect(all.getAttribute("aria-checked")).toBe("true"));
  await user.keyboard("{/ArrowLeft}");
  expect(document.activeElement).toBe(all);
});
