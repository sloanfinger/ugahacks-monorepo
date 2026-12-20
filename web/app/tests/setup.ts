import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// jsdom has no layout, so it can't scroll. The router scrolls on navigation.
window.scrollTo = vi.fn();
Element.prototype.scrollIntoView = vi.fn();

// jsdom has no matchMedia. Every query starts unmatched and shares this object,
// so a test can change it.
const query = Object.assign(new EventTarget(), {
  matches: false,
  media: "",
  onchange: null,
  addListener() {},
  removeListener() {},
});
window.matchMedia = () => query;

afterEach(() => {
  cleanup();
  query.matches = false;
});
