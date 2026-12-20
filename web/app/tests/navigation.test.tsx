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

test("the homepage address leads to the MyByte example for now", async () => {
  const { router } = await open("/");
  expect(router.state.location.pathname).toBe("/design/mybyte/dashboard");
});

test("an unknown page says so", async () => {
  await open("/design/mybyte/nope");
  screen.getByRole("heading", { name: "Page not found" });
});

test("Tab goes from the open menu's button through its links, and Escape returns", async () => {
  const { user } = await open("/design/mybyte/dashboard");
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
  const { user } = await open("/design/mybyte/dashboard");
  const button = screen.getByRole("button", { name: "Menu" });
  await user.click(button);
  expect(button.getAttribute("aria-expanded")).toBe("true");
  screen.getByRole("button", { name: "MyByte navigation" }).focus();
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

test("signing out from the drawer closes it", async () => {
  const { router, user } = await open("/design/mybyte/profile");
  await user.click(screen.getByRole("button", { name: "MyByte navigation" }));
  const drawer = await screen.findByRole("dialog");
  await user.click(within(drawer).getByRole("button", { name: "Sign out" }));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  expect(router.state.location.pathname).toBe("/design/mybyte/dashboard");
});

test.each([
  ["/design/mybyte/profile", 3],
  ["/design/mybyte/el", 4],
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
