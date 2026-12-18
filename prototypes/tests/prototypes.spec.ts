import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { designs, pages } from "../src/navigation";

async function check(page: Page, name: string) {
  await page.locator("h1").waitFor();
  await page.evaluate(() => document.fonts.ready);
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  expect.soft(width, name).toBe(page.viewportSize()?.width);
  if (process.env.CAPTURE) {
    await page.mouse.move(0, 0);
    await page.screenshot({
      path: "screenshots/" + test.info().project.name + "/" + name + ".png",
      fullPage: name !== "n/organizer-nav",
    });
  }
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  for (const issue of violations) {
    expect
      .soft(
        issue.nodes.map((n) => n.target.join(" ") + " " + n.failureSummary),
        name + " " + issue.id,
      )
      .toEqual([]);
  }
}

test("Choose a starting page and open a phone preview", async ({ page }) => {
  await page.goto("/");
  await check(page, "index");
  await page.getByLabel("Page", { exact: true }).selectOption("el");
  await page.getByRole("button", { name: "Phone" }).click();
  await page.getByRole("heading", { name: "After Hours" }).click();
  const preview = page.frameLocator("iframe");
  await expect(
    preview.getByRole("heading", { name: "EL progress" }),
  ).toBeVisible();
  await preview.getByLabel("Compare designs").click();
  await preview.getByText("B · Byte Club").click();
  await expect(preview.locator(".site.b")).toBeVisible();
});

for (const { id: theme } of designs) {
  test(theme + " pages", async ({ page }) => {
    const external: string[] = [];
    page.on("request", (r) => {
      if (!r.url().startsWith("http://127.0.0.1:5198/")) external.push(r.url());
    });
    for (const slug of Object.keys(pages)) {
      await page.goto("/" + theme + "/" + slug);
      await page.locator(".site." + theme).waitFor();
      await check(page, theme + "/" + (slug || "home"));
      if (slug === "register") {
        for (const step of ["needs", "review"]) {
          await page.getByRole("button", { name: "Continue" }).click();
          await check(page, theme + "/register-" + step);
        }
        await page
          .getByRole("button", { name: "Confirm registration" })
          .click();
        await page.getByText("Go to dashboard").click();
        await expect(page.getByText("View confirmation")).toBeVisible();
      }
    }
    expect(external).toEqual([]);
  });
  test(theme + " student flows", async ({ page }) => {
    await page.goto("/" + theme + "/");
    await page.getByText("MyByte", { exact: true }).first().click();
    await page.getByRole("button", { name: "Sign in" }).click();
    await page.getByText("My profile").click();
    await page.getByLabel("Display name").fill("Sam Demo");
    await page.getByText("Save changes").click();
    await page.getByRole("main").getByText("Dashboard").click();
    await expect(page.getByRole("heading", { name: "Hi, Sam!" })).toBeVisible();
    await page.getByText("6.75 h counted").click();
    await page.getByLabel("Preview project tier").selectOption("Advanced");
    await expect(
      page.getByText("Total hours met.", { exact: false }),
    ).toBeVisible();
    await expect(page.getByText("2.25 / 3 h")).toBeVisible();
    await expect(page.getByText("1.5 h counted")).toBeVisible();
    await expect(page.getByText("0.5 h pending")).toBeVisible();
    await page.getByText("Write", { exact: true }).click();
    await page.getByRole("textbox").fill("I checked a circuit.");
    await page.getByText("Submit reflection").click();
    await page.getByText("Edit", { exact: true }).click();
    await expect(page.getByRole("textbox")).toHaveValue("I checked a circuit.");
    await page.getByRole("textbox").fill("I tested a light sensor.");
    await page.getByText("Update reflection").click();
    await page.getByText("Revise", { exact: true }).click();
    await page.getByRole("textbox").fill("I added labels to the bus routes.");
    await page.getByText("Submit revision").click();
    await page.getByText("Needs action").click();
    await expect(page.getByRole("status")).toContainText("caught up");
  });
}
test("Keyboard navigation and narrow screens", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  for (const { id: theme } of designs) {
    await page.goto("/" + theme + "/dashboard");
    const menu = page.getByRole("button", { name: "Menu" });
    await menu.focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await expect(
      page
        .getByRole("navigation", { name: "Main" })
        .getByText(theme === "n" ? "About" : "Dashboard"),
    ).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    if (theme === "n") {
      await page
        .getByRole("button", { name: "MyByte navigation" })
        .press("Enter");
      await page
        .getByRole("navigation", { name: "MyByte" })
        .getByText("Dashboard")
        .focus();
    } else {
      await page.keyboard.press("Enter");
      await page.keyboard.press("Tab");
    }
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    await expect(
      page.getByRole("heading", { name: "EL progress" }),
    ).toBeVisible();
    for (const slug of Object.keys(pages)) {
      await page.goto("/" + theme + "/" + slug);
      await page.locator("h1").waitFor();
      await page.evaluate(() => document.fonts.ready);
      if (!slug) {
        const logo = page.locator(".front .logo");
        expect(await logo.evaluate((el) => el.clientHeight)).toBeLessThan(30);
      }
      expect
        .soft(
          await page.evaluate(() => document.documentElement.scrollWidth),
          theme + "/" + slug,
        )
        .toBe(320);
    }
  }
});
test("Registration edits, sign up and organizer previews", async ({ page }) => {
  await page.goto("/b/sign-up");
  await page.getByLabel("Display name").fill("Lee Demo");
  await page.getByRole("button", { name: "Sign up" }).click();
  await page.getByText("Register now").click();
  await expect(page.getByLabel("Display name")).toHaveValue("Lee Demo");
  await page.getByText("Continue").click();
  await page.getByLabel("Shirt size").selectOption("XL");
  await page.getByText("Continue").click();
  await page.getByText("Back", { exact: true }).click();
  await expect(page.getByLabel("Shirt size")).toHaveValue("XL");
  await page.getByText("Continue").click();
  await page.getByText("Confirm registration").click();
  await page.getByText("Go to dashboard").click();
  await page.getByText("Attendance", { exact: true }).click();
  await page.getByText("Import 2 rows").click();
  await expect(page.getByRole("status")).toContainText("Skipped 2 rows");
  await page.getByText("Back to dashboard").click();
  await page.getByText("Scanner", { exact: true }).click();
  await page.getByText("Simulate scan").click();
  await expect(page.getByRole("status")).toContainText("checked in");
});

test("Each academic year has one roster and all its event profiles", async ({
  page,
}) => {
  await page.goto("/b/");
  await expect(
    page
      .locator(".hero")
      .getByRole("link", { name: "Register for UGAHacks 12" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Learn more about UGAHacks" }).click();
  await expect(page.locator("#about")).toBeInViewport();
  const events = page.locator("#events");
  const profiles = events.getByRole("article");
  const choice = page.getByLabel("Team by academic year");
  await expect(profiles.locator("h3")).toHaveText(["CADathon", "UGAHacks 12"]);
  await expect(page.locator("#team h3")).toHaveText([
    "Directors",
    "Advisors",
    "Marketing",
    "Logistics + CE",
    "Sponsorship",
    "Tech",
  ]);
  if (process.env.CAPTURE) {
    const folder = "screenshots/" + test.info().project.name + "/";
    await page.mouse.move(0, 0);
    await page.evaluate(() => document.fonts.ready);
    await events.screenshot({ path: folder + "timeline.png" });
    await page.locator("#team").screenshot({ path: folder + "team.png" });
  }
  await expect(profiles.locator(".event-title span")).toHaveText([
    "Fall 2026",
    "Spring 2027",
  ]);
  await expect(choice.locator("option:checked")).toHaveText("2026/27 team");
  await page.getByRole("button", { name: "Previous academic year" }).click();
  await expect(profiles.locator("h3")).toHaveText(["UGAHacks 11"]);
  await expect(choice.locator("option:checked")).toHaveText("2025/26 team");
  await page.getByRole("button", { name: "Next academic year" }).click();
  await expect(choice.locator("option:checked")).toHaveText("2026/27 team");
  const stops = events
    .getByRole("group", { name: "Choose an academic year" })
    .getByRole("button");
  await expect(stops).toHaveCount(12);
  await expect(choice.locator("option")).toHaveCount(12);
  const totals = [4, 6, 9, 15, 24, 32, 22, 26, 39, 38, 38, 40];
  const banners = new Set();
  const marks = new Set();
  for (const [i, button] of (await stops.all()).entries()) {
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(button).toHaveAttribute("aria-pressed", "true");
    const year = await button.locator(".year").innerText();
    const count = ["2022/23", "2023/24", "2024/25", "2026/27"].includes(year)
      ? 2
      : 1;
    await expect(profiles).toHaveCount(count);
    await expect(button.locator(".event-mark")).toHaveCount(count);
    await expect(choice.locator("option:checked")).toHaveText(year + " team");
    await expect(page.locator(".team-group li svg")).toHaveCount(
      totals[i] ?? 0,
    );
    await events
      .getByRole("link", { name: "Meet the " + year + " team" })
      .click();
    await expect(page.locator("#team-title")).toBeInViewport();
    for (const [index, profile] of (await profiles.all()).entries()) {
      const banner = profile.locator(".event-art > img");
      await expect(profile.locator("p")).toBeVisible();
      await expect(profile.locator("p")).toHaveText(/.{65,}/);
      await expect(banner).toHaveAttribute(
        "alt",
        await profile.locator("h3").innerText(),
      );
      await expect
        .poll(() =>
          banner.evaluate(
            (img) => img instanceof HTMLImageElement && img.naturalWidth > 0,
          ),
        )
        .toBe(true);
      const mark = await button.locator(".event-mark").nth(index).innerHTML();
      expect(
        await page.locator("#team .event-mark").nth(index).innerHTML(),
      ).toBe(mark);
      marks.add(mark);
      banners.add(await banner.getAttribute("src"));
    }
  }
  expect(marks.size).toBe(16);
  expect(banners.size).toBe(16);
  await choice.selectOption({ label: "2023/24 team" });
  await expect(
    events.getByRole("button", { name: /^2023\/24,/ }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(profiles.locator("h3")).toHaveText([
    "Makeathon II",
    "UGAHacks 9",
  ]);
});
test("Switch themes while reviewing a registration", async ({ page }) => {
  await page.goto("/a/register");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("Shirt size").selectOption("L");
  for (const d of designs.slice(1)) {
    await page.getByLabel("Compare designs").click();
    await page.getByText(d.id.toUpperCase() + " · " + d.name).click();
    await expect(page.locator(".site." + d.id)).toBeVisible();
    await expect(page.getByLabel("Shirt size")).toHaveValue("L");
  }
});
test("All designs keep the dark theme, MLH badge and student flows", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".cover")).toHaveCount(6);
  for (const { id: theme } of designs) {
    await page.goto("/" + theme + "/");
    await expect(page.locator("main h1")).toHaveCount(1);
    await expect(page.locator("#about")).toBeVisible();
    const aboutLink = page.locator(
      theme === "n" ? "#about a[href$='/el-credit']" : "#about a[href$='/el']",
    );
    await expect(aboutLink).toBeVisible();
    const badge = page.getByRole("link", {
      name: /Major League Hacking official 2027/,
    });
    await expect(badge).toHaveAttribute("href", "https://mlh.io/na");
    await expect(badge.locator("img")).toHaveAttribute(
      "src",
      "/mlh-trust-badge-2027-white.svg",
    );
    await expect(badge.locator("img")).toBeInViewport({ ratio: 1 });
    await expect(page.locator(".site")).toHaveCSS("color-scheme", "dark");
    await expect(page.locator(".site")).toHaveCSS(
      "background-color",
      "rgb(16, 16, 16)",
    );
    await expect
      .poll(() =>
        page
          .locator(".site")
          .evaluate((el) =>
            getComputedStyle(el).getPropertyValue("--primary").trim(),
          ),
      )
      .toBe("#ba0c2f");
    await expect(page.locator(".eyebrow")).toHaveCount(0);
    if (theme === "a" || theme === "b") {
      await expect(
        page.locator(".hero > .wrap > :first-child > img"),
      ).toHaveAttribute("src", "/laptop.svg");
      await expect(page.locator(".announcement")).toHaveCSS(
        "background-color",
        "rgb(186, 12, 47)",
      );
      await expect(page.locator(".hero .actions a").last()).toHaveCSS(
        "box-shadow",
        "none",
      );
      await expect(page.locator(".hero .actions a").last()).toHaveCSS(
        "border-width",
        "0px",
      );
    }
    await aboutLink.click();
    if (theme === "n") await page.getByText("Check my progress").click();
    await expect(page.locator(".overview .meter")).toHaveCount(2);
    await expect(page.locator(".ledger > ul > .activity")).toHaveCount(6);
    await page.goto("/" + theme + "/");
    await page.locator("main .announcement").click();
    await expect(page.locator("h1")).toHaveText("Registration");
    await expect(page.getByText("1. Your details")).toHaveCount(1);
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByText("2. Event needs")).toBeFocused();
  }
  for (const retired of ["c", "d", "e", "f", "g", "h", "i", "j"]) {
    await page.goto("/" + retired + "/");
    await expect(page.locator(".covers")).toBeVisible();
  }
});
test("Shared Studio keeps the original Byte and respects reduced motion", async ({
  page,
}) => {
  await page.goto("/compare?left=m&right=n");
  const original = page.frameLocator("iframe").first();
  const shared = page.frameLocator("iframe").last();
  await expect(original.locator(".m-illustrator")).toBeVisible();
  await expect(original.locator(".studio-cursor")).toHaveCount(0);
  await expect(shared.locator(".byte-layer img")).toHaveAttribute(
    "src",
    "/laptopbyte.svg",
  );
  await expect(shared.locator(".motion-control")).toBeHidden();
  await expect(shared.locator(".sketch-line")).toHaveCSS(
    "animation-name",
    "none",
  );
  await expect(shared.locator(".pen-cursor")).toHaveCSS(
    "offset-distance",
    "100%",
  );
  await expect(
    shared.getByRole("heading", { name: "Boot Up Your Dreams." }),
  ).toBeVisible();
});

test("Shared Studio links students and sponsors to the right next step", async ({
  page,
}) => {
  await page.goto("/n/");
  const feature = page.getByRole("region", { name: "UGAHacks 12" });
  await expect(feature).toContainText("Miller Learning Center");
  await expect(page.locator(".studio-word")).toHaveText([
    "Create.",
    "Inspire.",
    "Code.",
  ]);
  await expect(page.locator(".studio-word:visible")).toHaveText(["Create."]);
  await feature.getByRole("link", { name: "Register now" }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Confirm registration" }).click();
  await expect(page.locator(".confirmation")).toContainText(
    "Miller Learning Center",
  );
  await page.getByText("Go to dashboard").click();
  await expect(page.locator(".event-card")).toContainText(
    "Miller Learning Center",
  );

  await page.goto("/n/");
  await page.locator(".m-canvas").getByText("Become a sponsor").click();
  await expect(page.locator("#sponsors-title")).toBeInViewport();
  await page.getByText("Talk to our sponsorship team").click();
  const contact = page.locator("#sponsorships");
  await expect(contact).toBeInViewport();
  await expect(contact.getByText("partners@ugahacks.example")).toBeVisible();
});

test("Shared Studio shows the organizers and events for each program", async ({
  page,
}) => {
  await page.goto("/n/");
  const archive = page.locator("#events");
  const team = archive.locator("#team");
  for (const [name, year, count] of [
    ["UGAHacks 11", "2025–26", 38],
    ["Make Week", "2024–25", 38],
    ["CADathon", "2026–27", 40],
  ] as const) {
    await page.getByText("Explore " + name).click();
    await expect(archive.locator("#events-title")).toBeInViewport();
    await expect(archive.locator(".year-caption strong")).toHaveText(year);
    await expect(archive.locator(".recaps")).toContainText(name);
    await expect(team.locator("li")).toHaveCount(count);
    await archive.getByText(count + " organizers").click();
    await expect(team.getByText(year + " roster")).toBeInViewport();
    await team.getByText("Back to timeline").click();
    await expect(archive.locator("#events-title")).toBeInViewport();
  }
  await expect(archive.locator(".recap h3")).toHaveText([
    "CADathon",
    "UGAHacks 12",
  ]);
  await archive.getByRole("button", { name: "Previous academic year" }).click();
  await expect(archive.locator(".recap h3")).toHaveText(["UGAHacks 11"]);
  await expect(team.locator("#team-title")).toHaveText("2025–26 roster");
});

test("Shared Studio keeps the latest year on the left and the timeline above the roster", async ({
  page,
}) => {
  await page.goto("/n/#team");
  const years = page.locator(".timeline button");
  const picker = page.locator(".year-picker");
  await expect(years.first()).toHaveAccessibleName(
    "2026–27, CADathon, UGAHacks 12",
  );
  await expect(years.last()).toHaveAccessibleName("2015–16, UGAHacks 1");
  await expect(page.locator("#team-title")).toBeInViewport();
  await page.locator(".team-group").last().scrollIntoViewIfNeeded();
  await expect(picker).toBeInViewport({ ratio: 1 });
  await page
    .getByRole("button", { name: "Previous academic year" })
    .press("Enter");
  const title = page.locator("#team-title");
  await expect(title).toHaveText("2025–26 roster");
  await expect(title).toBeInViewport();
  expect(
    await title.evaluate((el) => el.getBoundingClientRect().top),
  ).toBeGreaterThan(
    await picker.evaluate((el) => el.getBoundingClientRect().bottom),
  );
  await expect(
    page.locator(".team-group").first().locator("li").first(),
  ).toContainText("Lead director");
  await years.last().press("Enter");
  await expect(years.last()).toBeInViewport({ ratio: 0.98 });
  await expect(title).toHaveText("2015–16 roster");
  await expect(title).toBeInViewport();
});

test("Shared Studio links every past event to its archive and available recaps", async ({
  page,
}) => {
  await page.goto("/n/#events");
  const archives = new Set<string>();
  const recaps: string[] = [];
  for (const button of await page.locator(".timeline button").all()) {
    await button.press("Enter");
    for (const card of await page.locator(".recap").all()) {
      const event = await card.locator("h3").innerText();
      if (event === "UGAHacks 12") continue;
      const site = card.getByRole("link", { name: "Event site for " + event });
      await expect(site).toHaveAttribute("target", "_blank");
      await expect(site).toHaveAttribute(
        "href",
        /^https:\/\/[\w]+\.uga(hacks|makes)\.com\/$/,
      );
      archives.add((await site.getAttribute("href")) ?? "");
      const recap = card.getByRole("link", { name: /Wrapped|Recap PDF/ });
      if (await recap.count()) {
        await expect(recap).toHaveAttribute(
          "href",
          /\.pdf|11\.wrapped\.ugahacks\.com/,
        );
        recaps.push(event);
      }
    }
  }
  expect(archives.size).toBe(15);
  expect(recaps).toEqual([
    "UGAHacks 11",
    "UGAHacks 8",
    "UGAHacks 7",
    "UGAHacks 6",
    "UGAHacks 5",
  ]);
});

test("Shared Studio types each word without moving registration", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/n/");
  await page.locator(".studio-word").first().waitFor();
  await page.evaluate(() => document.fonts.ready);
  const frame = (time: number) =>
    page.evaluate((t) => {
      for (const animation of document.getAnimations()) {
        animation.pause();
        animation.currentTime = t;
      }
      const word = [...document.querySelectorAll(".studio-word")].find(
        (el) => getComputedStyle(el).opacity === "1",
      );
      return {
        text:
          word &&
          [...word.children]
            .filter((el) => getComputedStyle(el).opacity === "1")
            .map((el) => el.textContent)
            .join(""),
        font: word && getComputedStyle(word).fontFamily,
        editor:
          word?.lastElementChild &&
          getComputedStyle(word.lastElementChild, "::before").content,
        y: document.querySelector(".announcement")?.getBoundingClientRect().top,
      };
    }, time);
  const first = await frame(0);
  expect(first.text).toBe("Create.");
  expect((await frame(3250)).text).toBe("Ins");
  const second = await frame(4000);
  const third = await frame(8000);
  expect(first.editor).toMatch(/Rae.*Bold/);
  expect(second.editor).toMatch(/Rae.*Serif/);
  expect(third.editor).toMatch(/Rae.*Mono/);
  expect(second.text).toBe("Inspire.");
  expect(third.text).toBe("Code.");
  expect(new Set([first.font, second.font, third.font]).size).toBe(3);
  expect([second.y, third.y]).toEqual([first.y, first.y]);
});

test("Program links in Shared Studio change both academic years", async ({
  page,
}) => {
  await page.goto("/compare?left=m&right=n#about");
  const m = page.frameLocator("iframe").first();
  const n = page.frameLocator("iframe").last();
  await n.getByText("Explore Make Week").click();
  await expect(
    m.getByLabel("Team by academic year").locator("option:checked"),
  ).toHaveText("2024/25 team");
  for (const preview of [m, n]) {
    await expect(preview.locator("#events-title")).toBeInViewport();
    await expect(preview.locator(".recap h3")).toHaveText([
      "Makeathon III · Make Week",
      "UGAHacks X",
    ]);
  }
});

test("Shared Studio can pause and resume the entire animation by keyboard", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/n/");
  const control = page.getByRole("button", { name: /hero animation/ });
  const scene = page.locator(".m-lettering");
  const states = () =>
    scene.evaluate((el) => [
      ...new Set(el.getAnimations({ subtree: true }).map((a) => a.playState)),
    ]);
  await expect.poll(states).toEqual(["running"]);
  await control.press("Enter");
  await expect(control).toHaveAccessibleName("Resume hero animation");
  await expect.poll(states).toEqual(["paused"]);
  await control.press("Space");
  await expect.poll(states).toEqual(["running"]);
  await page.locator(".announcement").click();
  await expect(
    page.getByRole("heading", { name: "Registration" }),
  ).toBeVisible();
});

test("Byte Arcade counts taps and keyboard jumps with reduced motion", async ({
  page,
}) => {
  await page.goto("/l/");
  const jump = page.getByRole("button", { name: "Make Byte jump" });
  await jump.click();
  await expect(jump).toContainText("1 jump");
  await jump.press("Enter");
  await expect(jump).toContainText("2 jumps");
  await expect(jump.locator("img")).toHaveCSS("animation-name", "none");
});

test("Byte Club uses Bulldog Red and the original campus laptop", async ({
  page,
}) => {
  await page.goto("/b/");
  await expect(page.locator("h1")).toHaveCSS("font-family", /Raleway/);
  await expect(page.locator(".announcement")).toHaveCSS(
    "background-color",
    "rgb(186, 12, 47)",
  );
  await expect(page.locator(".campus-laptop img")).toHaveAttribute(
    "src",
    "/laptop.svg",
  );
  await expect(page.locator(".campus-laptop .keycaps")).toBeVisible();
});

test("Compare designs side by side in both viewport sizes", async ({
  page,
}, info) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Side by side" }).click();
  const left = page.frameLocator("iframe").first();
  const right = page.frameLocator("iframe").last();
  await expect(left.locator(".site.a")).toBeVisible();
  await expect(right.locator(".site.b")).toBeVisible();
  const mobile = info.project.name === "mobile";
  await expect(left.locator("body")).toHaveCSS(
    "width",
    mobile ? "390px" : "1280px",
  );
  await check(page, "compare");
  await page.getByRole("button", { name: "Phone" }).click();
  await page.getByLabel("Page", { exact: true }).selectOption("el");
  await expect(right.getByLabel("Preview project tier")).toBeVisible();
  await expect(left.locator("body")).toHaveCSS("width", "390px");
  await check(page, "compare-el");
  await left.getByLabel("Preview project tier").selectOption("Advanced");
  await expect(right.getByLabel("Preview project tier")).toHaveValue(
    "Advanced",
  );
  await page.getByLabel("Right design").selectOption("a");
  await expect(right.locator(".site.a")).toBeVisible();
  await right.getByText("Needs action").click();
  await expect(left.getByText("Needs action")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.getByLabel("Left design").selectOption("a");
  await expect(right.locator(".site.b")).toBeVisible();
  await expect(left.getByLabel("Preview project tier")).toHaveValue("Advanced");
  await page.getByRole("button", { name: "Desktop" }).click();
  await expect(left.locator("body")).toHaveCSS("width", "1280px");
  await page.reload();
  await expect(right.locator(".site.b .progress")).toBeVisible();
  await expect(left.locator(".site.a .progress")).toBeVisible();
  await expect(left.locator("body")).toHaveCSS("width", "1280px");
  await page.getByLabel("All directions").click();
  await expect(page.getByLabel("Page", { exact: true })).toHaveValue("el");
  await expect(page.getByRole("button", { name: "Desktop" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

test("Navigate and edit a registration side by side", async ({ page }) => {
  await page.goto("/?page=register&phone=true");
  await page.getByRole("link", { name: "Side by side" }).focus();
  await page.keyboard.press("Enter");
  const left = page.frameLocator("iframe").first();
  const right = page.frameLocator("iframe").last();
  await left.getByLabel("Display name").fill("Sam Demo");
  await expect(right.getByLabel("Display name")).toHaveValue("Sam Demo");
  await right.getByText("Continue").click();
  await left.getByLabel("Shirt size").selectOption("XL");
  await page.getByLabel("Right design").selectOption("a");
  await expect(right.getByLabel("Shirt size")).toHaveValue("XL");
  await right.getByText("Continue").click();
  await left.getByText("Confirm registration").click();
  await right.getByText("Go to dashboard").click();
  await expect(left.getByText("View confirmation")).toBeVisible();
  await expect(page.getByLabel("Page", { exact: true })).toHaveValue(
    "dashboard",
  );
  await page.setViewportSize({ width: 320, height: 720 });
  await expect
    .poll(() => page.evaluate(() => document.documentElement.scrollWidth))
    .toBe(320);
});

test("Compare homepage sections and skip navigation with the keyboard", async ({
  page,
}) => {
  await page.goto("/compare?left=b&right=b&phone=false");
  const left = page.frameLocator("iframe").first();
  const right = page.frameLocator("iframe").last();
  await expect(right.locator(".site.a")).toBeVisible();
  await left.getByRole("link", { name: "Events", exact: true }).first().focus();
  await page.keyboard.press("Enter");
  await expect(left.locator("#events")).toBeInViewport();
  await expect(right.locator("#events")).toBeInViewport();
  await page.getByRole("button", { name: "Phone" }).click();
  await expect(page).toHaveURL(/#events$/);
  await expect(right.locator("#events-title")).toBeInViewport();
  await left.getByRole("button", { name: /^2023\/24,/ }).click();
  await expect(right.getByRole("img", { name: "Makeathon II" })).toBeVisible();
  await expect(
    right.getByLabel("Team by academic year").locator("option:checked"),
  ).toHaveText("2023/24 team");
  await page.getByLabel("Right design").selectOption("k");
  await expect(right.locator(".site.k")).toBeVisible();
  await expect(
    right.getByLabel("Team by academic year").locator("option:checked"),
  ).toHaveText("2023/24 team");
  await left.getByText("Skip to content").focus();
  await page.keyboard.press("Enter");
  await expect(left.locator("main")).toBeFocused();
  await expect(right.locator("#events")).toBeInViewport();
  await expect(left.locator("iframe")).toHaveCount(0);
});

test("Direct timeline links align both previews after the fonts load", async ({
  page,
}) => {
  await page.goto("/compare?left=a&right=b#events");
  for (const side of [0, 1]) {
    const section = page.frameLocator("iframe").nth(side).locator("#events");
    await expect(section).toBeInViewport();
    await section.evaluate((e) => e.ownerDocument.fonts.ready);
    await expect
      .poll(() =>
        section.evaluate((e) => Math.abs(e.getBoundingClientRect().top)),
      )
      .toBeLessThan(2);
    await expect(
      section.getByRole("link", { name: "Meet the 2026/27 team" }),
    ).toBeVisible();
  }
  if (process.env.CAPTURE) {
    await page.mouse.move(0, 0);
    await page.screenshot({
      path: "screenshots/" + test.info().project.name + "/compare-timeline.png",
    });
  }
});

test("Switch teams twice without leaving the comparison", async ({ page }) => {
  await page.goto("/compare?left=l&right=m&phone=true#events");
  const left = page.frameLocator("iframe").first();
  const right = page.frameLocator("iframe").last();
  for (const year of ["2025/26", "2026/27"]) {
    await left
      .getByRole("button", { name: new RegExp("^" + year + ",") })
      .click();
    await left
      .getByRole("link", { name: "Meet the " + year + " team" })
      .focus();
    await page.keyboard.press("Enter");
    for (const preview of [left, right]) {
      await expect(
        preview.getByLabel("Team by academic year").locator("option:checked"),
      ).toHaveText(year + " team");
      await expect(preview.locator("#team-title")).toBeInViewport();
    }
  }
});

async function openRail(page: Page) {
  const nav = page.getByRole("navigation", { name: "MyByte" });
  if (!(await nav.isVisible()))
    await page.getByRole("button", { name: "MyByte navigation" }).click();
  return nav;
}

test("Shared Studio keeps site navigation in MyByte and distinguishes event hosts", async ({
  page,
}) => {
  await page.goto("/n/sign-in");
  await page.getByRole("button", { name: "Sign in" }).click();
  const main = page.getByRole("navigation", { name: "Main" });
  const student = await openRail(page);
  await expect(student.getByText("Dashboard")).toBeVisible();
  await student.getByText("EL progress").click();
  await expect(page.locator("h1")).toHaveText("EL progress");
  const menu = page.getByRole("button", { name: "Menu" });
  if (await menu.isVisible()) await menu.click();
  await expect(main.getByText("Organizers")).toBeVisible();
  await expect(main.getByText("EL progress")).toHaveCount(0);
  await main.getByText("Events").click();
  await expect(page.locator("h1")).toHaveText("Events");
  await expect(page.locator(".partners article")).toHaveCount(4);
  await page.getByRole("button", { name: "UGA clubs" }).click();
  await expect(page.locator(".partners article")).toHaveCount(2);
  await page.getByText("Build a light sensor").click();
  await expect(page.getByText(/Wire a sensor/)).toBeVisible();
  await page.getByRole("button", { name: "Community" }).click();
  await expect(page.getByText(/Wire a sensor/)).toHaveCount(0);
  await page.getByRole("button", { name: /Repair café/ }).press("Enter");
  await expect(page.getByText(/Bring a small/)).toBeVisible();
  await page.getByText("Organizer archive").click();
  await expect(page.locator("#events-title")).toBeInViewport();
  await page.locator("header").getByText("MyByte", { exact: true }).click();
  await openRail(page);
  await expect(student).toBeVisible();
  await student.getByText("Sign out").click();
  await expect(page.locator("h1")).toHaveText("Sign in");
});

test("Shared Studio opens organizer profiles with a pointer, touch and keyboard", async ({
  page,
}, info) => {
  await page.goto("/n/#team");
  const lead = page.getByRole("button", { name: /About Sam Lane/ });
  await expect(page.locator("#team-title")).toBeInViewport();
  if (info.project.name === "mobile") await lead.tap();
  else await lead.hover();
  const profile = page.getByRole("dialog", { name: "Sam Lane" });
  await expect(profile).toBeInViewport({ ratio: 1 });
  await expect(profile.locator("blockquote")).toHaveText(/demo crashed/);
  await profile.getByRole("button", { name: "LinkedIn" }).click();
  await expect(profile.getByRole("status")).toContainText("LinkedIn");
  if (process.env.CAPTURE)
    await page.screenshot({
      path: "screenshots/" + info.project.name + "/n/organizer.png",
    });
  await page.keyboard.press("Escape");
  await expect(profile).toHaveCount(0);
  await expect(lead).toBeFocused();
  await lead.press("Enter");
  await profile.getByRole("button", { name: "Close profile" }).click();
  await expect(profile).toHaveCount(0);
  await page.getByRole("button", { name: "Previous academic year" }).click();
  await page.locator(".person").first().press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
});

test("Partner officers publish and withdraw a workshop on the EL calendar", async ({
  page,
}) => {
  await page.goto("/n/manage");
  await page.getByRole("button", { name: "Edit Build a light sensor" }).click();
  await check(page, "n/event-editor");
  await page.getByText("Cancel", { exact: true }).click();
  await page.getByText("New event").click();
  await page.getByLabel("Event name").fill("Microcontroller lab");
  await page.getByLabel("Location or meeting link").fill("Engineering room 2");
  await page.getByLabel("Public description").fill("Build an alarm.");
  await page.getByLabel("EL involvement hours").fill("1.35");
  await page.getByLabel("Visibility").selectOption("public");
  await page.getByText("Save event").click();
  await expect(page.getByLabel("EL involvement hours")).toBeVisible();
  await page.getByLabel("EL involvement hours").fill("1.25");
  await page.getByText("Save event").click();
  await expect(page.getByRole("status")).toContainText("public calendar");
  await page.getByRole("link", { name: "Public calendar" }).click();
  await page.getByRole("button", { name: "Calendar", exact: true }).click();
  await check(page, "n/calendar");
  await page.getByLabel("EL credit only").check();
  await expect(page.getByText("Portfolio feedback night")).toHaveCount(0);
  await page.getByRole("button", { name: /day 31,/ }).click();
  await expect(page.locator(".partners article")).toHaveCount(1);
  await expect(page.locator(".partners article")).toContainText(
    "1.25 h EL · SRO",
  );
  await page.getByRole("button", { name: "Next month" }).click();
  await expect(page.getByText(/No events match/)).toBeVisible();
  await page.goBack();
  await page.getByRole("button", { name: "Edit Microcontroller lab" }).click();
  await page.getByLabel("Visibility").selectOption("draft");
  await page.getByText("Save event").click();
  await page.getByRole("link", { name: "Public calendar" }).click();
  await expect(page.locator(".partners article")).toHaveCount(4);
});

test("Officers have separate permissions and organizers check in a sample pass", async ({
  page,
}) => {
  await page.goto("/n/dashboard");
  const nav = await openRail(page);
  if (await page.getByRole("dialog").isVisible()) {
    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("button", { name: "MyByte navigation" }),
    ).toBeFocused();
    await openRail(page);
  }
  await nav.getByText("Permissions").click();
  await page.getByLabel("Officer email").fill("lee@example.com");
  await page.getByLabel("Review reflections").check();
  await page.getByText("Add officer").click();
  await expect(page.getByRole("status")).toContainText("Saved permissions");
  await page.getByLabel("Edit lee@example.com").click();
  await page.getByLabel("Record attendance").check();
  await page.getByText("Save permissions").click();
  await expect(
    page.getByText("Record attendance · Review reflections"),
  ).toBeVisible();
  await openRail(page);
  await nav.getByLabel("Organization").selectOption("UGAHacks");
  await expect(page.getByText("lee@example.com")).toHaveCount(0);
  await nav.getByText("Dashboard").click();
  await openRail(page);
  await check(page, "n/organizer-nav");
  await nav.getByText("Check-in scanner").click();
  await page.getByText("Simulate scan").click();
  await page.getByText("View registrations").click();
  await expect(page.getByText("3 registered · 2 checked in")).toBeVisible();
  await openRail(page);
  await nav.getByLabel("Organization").selectOption("Robotics Club");
  await expect(page.locator("h1")).toHaveText("Manage events");
  await (await openRail(page)).getByText("Permissions").click();
  await page.getByLabel("Edit lee@example.com").click();
  await page.getByText("Remove access").click();
  await expect(page.getByRole("status")).toContainText("Removed access");
});

test("Attendance exports follow the selected event and UGAHacks workshops stay separate", async ({
  page,
}) => {
  await page.goto("/n/attendance");
  const event = page.getByLabel("Robotics Club event");
  await event.selectOption("sensor");
  await page.getByText("Import 2 rows").click();
  const download = page.waitForEvent("download");
  await page.getByText("Export verified attendance").click();
  expect((await download).suggestedFilename()).toBe("attendance-sensor.csv");
  await event.selectOption("Robotics Club");
  await expect(page.getByText("Export verified attendance")).toHaveCount(0);
  await (await openRail(page)).getByText("Reflections").click();
  await page.getByLabel("Decision").selectOption("Revision requested");
  await page.getByText("Save review").click();
  await expect(page.getByRole("status")).toContainText("Revision requested");
  const nav = await openRail(page);
  await nav.getByLabel("Organization").selectOption("UGAHacks");
  await expect(page.getByRole("status")).toHaveText("Pending review");
  await nav.getByText("Manage events").click();
  await page
    .getByRole("button", { name: "Edit Practice your project demo" })
    .click();
  await page.getByLabel("Visibility").selectOption("public");
  await page.getByText("Save event").click();
  await page.getByText("Public events").click();
  await expect(page.locator("#workshops")).toContainText(
    "Practice your project demo",
  );
  await expect(page.locator("#partners article")).toHaveCount(4);
  await page.getByText("Read the EL guide").click();
  await page.getByText("When do hours count?").click();
  await expect(page.getByText(/stay pending for review/)).toBeVisible();
  await page.getByText("Contact the EL team").click();
  await expect(page.locator("#learning")).toContainText("el@ugahacks.example");
});
