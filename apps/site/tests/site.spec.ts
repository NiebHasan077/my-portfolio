import { expect, test } from "@playwright/test";

const pages = [
  "/",
  "/about/",
  "/publications/",
  "/research/netbench/",
  "/research/guarded-orchestration/",
  "/research/agentic-data-transfer-optimizer/",
  "/projects/kona-token-trade/",
  "/projects/card-personalization/",
  "/projects/loadlens/",
  "/cv/",
];
const navLabels = ["Work", "Publications", "About", "CV"];

test("home page leads with the name, the idea, and the work", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Nieb Hasan Neom",
  );
  await expect(
    page.getByText("the model proposes and the system decides"),
  ).toBeVisible();
  const work = page.locator("#work");
  for (const title of [
    "NetBench",
    "Guarded orchestration",
    "Agentic Data Transfer Optimizer",
    "Kona Token Trade",
    "Card Personalization System",
    "LoadLens",
  ])
    await expect(
      work.getByRole("heading", { level: 3, name: title, exact: true }),
    ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Résumé (PDF)" }).first(),
  ).toHaveAttribute("href", "/Nieb_Hasan_Neom_Resume.pdf");
  await expect(
    page
      .getByRole("region", { name: "Introduction" })
      .getByRole("link", { name: "LinkedIn", exact: true }),
  ).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/nieb-hasan-neom-72b604201/",
  );
});

test("home figures link to the page behind each number", async ({ page }) => {
  await page.goto("/");
  const figures = page.getByRole("list", { name: "At a glance" });
  for (const [figure, href] of [
    ["94–98%", "/research/agentic-data-transfer-optimizer/#results"],
    ["242", "/research/netbench/"],
    ["6 of 30", "/projects/kona-token-trade/"],
    ["279", "/publications/#citations"],
  ])
    await expect(
      figures.getByRole("link", { name: new RegExp(`^${figure}`) }),
    ).toHaveAttribute("href", href);
});

test("the tuning toy lets the agent search and says it is an illustration", async ({
  page,
}) => {
  const path = "/research/agentic-data-transfer-optimizer/";
  // Without JavaScript the figure still explains where the best setting sits.
  const html = await (await page.request.get(path)).text();
  expect(html).toContain("The best number of streams moves with the path");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(path);
  const toy = page.locator("[data-toy]");
  await expect(toy).toContainText("made-up numbers");
  await expect(toy).toContainText("not the real optimizer");
  await toy.getByRole("button", { name: "Busy shared link" }).click();
  await toy.getByRole("button", { name: "Let the agent try" }).click();
  await expect(toy.locator("[data-readout]")).toContainText(
    /The agent settled on \d+ streams/,
  );
  await expect(toy.locator(".probe.agent").first()).toBeVisible();
  await toy.getByRole("button", { name: "Nearby, quiet link" }).click();
  await expect(toy.locator(".probe")).toHaveCount(0);
});

test("the optimizer page shows its five-tier architecture", async ({
  page,
}) => {
  await page.goto("/research/agentic-data-transfer-optimizer/");
  const arch = page.locator("#architecture .arch");
  await expect(arch.locator(".arch-tier")).toHaveText([
    /Tier 1\s+Signal collection/,
    /Tier 2\s+Feature engineering/,
    /Tier 3\s+LLM reasoning/,
    /Tier 4\s+Execution safety/,
    /Tier 5\s+Learning and logging/,
  ]);
  await expect(arch.locator(".arch-collectors strong")).toHaveText([
    "TCP collector",
    "I/O collector",
    "Transfer collector",
    "Kernel collector",
  ]);
  await expect(arch.locator(".arch-tiers > li.model")).toContainText(
    "Diagnostic agent",
  );
  // One connection is drawn for each active sender worker, and none for a
  // paused one.
  await expect(arch.locator(".arch-wire i.on")).toHaveCount(
    await arch.locator(".arch-workers li:has-text('Active')").count(),
  );
  // Internals the owner has not published stay out of the public diagram.
  await expect(arch).not.toContainText(/response curve|evidence net|gate/i);
  // The diagram must fit a phone without sideways scrolling.
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test("the optimizer page opens with its one-slide summary", async ({
  page,
}) => {
  await page.goto("/research/agentic-data-transfer-optimizer/");
  const slide = page.locator(".summary-slide");
  await expect(slide.locator("img")).toHaveAttribute(
    "alt",
    /An Autopilot for the World's Data/,
  );
  await expect(
    slide.locator("a", { has: page.locator("img") }),
  ).toHaveAttribute("href", "/img/optimizer-summary-2400.webp");
  await expect(slide.locator("figcaption")).toContainText(
    "capacity of the network link",
  );
  const size = await slide
    .locator("img")
    .evaluate((img: HTMLImageElement) => img.naturalWidth);
  expect(size).toBeGreaterThan(0);
});

test("Publications charts citations per year", async ({ page }) => {
  await page.goto("/publications/");
  const chart = page.locator("figure.citations");
  await expect(chart.locator("rect.bar")).toHaveCount(7);
  await expect(chart.locator("figcaption")).toContainText("279 in total");
});

test("NetBench shows each model's mean score in each variant", async ({
  page,
}) => {
  await page.goto("/research/netbench/");
  const grid = page.locator(".score-grid");
  await expect(grid.locator("tbody th.model")).toHaveCount(11);
  const large = grid.locator("tr", { has: page.getByText("qwen3.5-27b") });
  await expect(large.locator("td.cell:not(.none)")).toHaveCount(6);
  await expect(large.locator("td.best")).toContainText("4.53");
  await expect(grid.locator("td.best")).toHaveCount(8);
  await expect(grid.locator("figcaption")).toContainText("under review");
  await expect(page.locator(".hbars rect.bar")).toHaveCount(6);
});

test("navigation is visible on every page", async ({ page }) => {
  for (const path of pages) {
    await page.goto(path);
    const nav = page.getByRole("navigation", { name: "Main" });
    for (const label of navLabels)
      await expect(
        nav.getByRole("link", { name: label, exact: true }),
      ).toBeVisible();
  }
});

test("no page scrolls sideways from 320 to 1440 px", async ({ page }, info) => {
  test.skip(info.project.name !== "chromium", "viewport sweep runs once");
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of pages) {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, `${path} at ${width}px`).toBeLessThanOrEqual(0);
    }
  }
});

test("menu links reach their pages", async ({ page }) => {
  await page.goto("/research/netbench/");
  const nav = page.getByRole("navigation", { name: "Main" });
  await nav.getByRole("link", { name: "Publications", exact: true }).click();
  await expect(page).toHaveURL(/\/publications\/$/);
  await expect(
    nav.getByRole("link", { name: "Publications", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  await nav.getByRole("link", { name: "Work", exact: true }).click();
  await expect(page).toHaveURL(/\/#work$/);
  await expect(page.locator("#work")).toBeInViewport();
});

test("keyboard focus is visible", async ({ page }, info) => {
  test.skip(info.project.name !== "chromium", "keyboard check runs on desktop");
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  const about = page
    .getByRole("navigation", { name: "Main" })
    .getByRole("link", { name: "About", exact: true });
  await about.focus();
  expect(
    await about.evaluate((el) => getComputedStyle(el).outlineStyle),
  ).not.toBe("none");
});

test("NetBench lists its five research questions", async ({ page }) => {
  await page.goto("/research/netbench/");
  await expect(page.locator("#evidence .rqs li b")).toHaveText([
    /^RQ1/,
    /^RQ2/,
    /^RQ3/,
    /^RQ4/,
    /^RQ5/,
  ]);
  await expect(page.locator("#evidence .rqs li").last()).toContainText(
    "preliminary case study",
  );
});

test("NetBench explorer filters real questions", async ({ page }) => {
  await page.goto("/research/netbench/");
  const explorer = page.locator("[data-explorer]");
  await explorer.scrollIntoViewIfNeeded();
  const count = explorer.locator("[data-count]");
  await expect(count).toContainText("233 matching · 233 scored · 9 excluded");
  await explorer
    .getByRole("button", { name: /^Concurrency Tuning and Scaling/ })
    .click();
  await expect(count).toContainText("9 matching");
  await explorer.getByRole("button", { name: "Hard", exact: true }).click();
  await expect(explorer.locator(".nb-item .hard").first()).toBeVisible();
  await page.getByLabel("Show the excluded items").check();
  await explorer
    .getByRole("button", { name: /^Concurrency Tuning and Scaling/ })
    .click();
  await explorer.getByRole("button", { name: "All levels" }).click();
  await expect(count).toContainText("242 matching");
});

test("guarded orchestration replay blocks until inputs are complete", async ({
  page,
}) => {
  await page.goto("/research/guarded-orchestration/");
  const replay = page.locator("[data-replay]");
  const gate = replay.locator("[data-gate]");
  await replay.getByRole("button", { name: "Next step" }).click();
  await expect(gate).toHaveText("Blocked: 3 inputs missing");
  await replay.getByRole("button", { name: "Next step" }).click();
  await expect(gate).toHaveText("Guard passed: the model runs once");
  for (let i = 0; i < 3; i++)
    await replay.getByRole("button", { name: "Next step" }).click();
  await expect(gate).toHaveText("Blocked: 7 inputs missing");
  const results = page.locator("#results");
  await expect(results).toContainText("98.5%");
  await expect(results).toContainText("300 of 300");
  await expect(results).toContainText("not the orchestration layer");
  await expect(
    results.getByRole("link", { name: "WORKS26 paper" }),
  ).toHaveAttribute("href", /computer\.org\/csdl/);
  await expect(
    page.getByRole("link", { name: /GitHub/ }).first(),
  ).toHaveAttribute(
    "href",
    "https://github.com/arif-zaman/pCorona-Orchestration",
  );
});

test("the guarded orchestration page explains each failure mode and its fix", async ({
  page,
}) => {
  await page.goto("/research/guarded-orchestration/");
  await expect(page.locator("#hard")).toContainText(
    "whether the scientific model actually ran",
  );
  await page.locator('#hard a[href="#failures"]').click();
  await expect(page.locator("#failures h2")).toBeInViewport();

  const failures = page.locator("#failures .failure");
  await expect(failures.locator("h3")).toHaveText([
    "Premature invocation",
    "Missed invocation",
    "State corruption",
  ]);
  for (const failure of await failures.all())
    await expect(failure.locator("dt")).toHaveText([
      "What goes wrong",
      "The decision",
      "What the tests showed",
    ]);
  // Each card carries the decision that used to sit in a separate list.
  await expect(failures.locator("dd b")).toHaveText([
    "Enforce completeness in the service, not the prompt.",
    "Keep the language model out of the science.",
    "Give every follow-up an explicit meaning.",
  ]);
  await expect(page.locator("#decisions")).toHaveCount(0);
  // The page must not claim more than the paper does: no check forces the
  // call, and six scenarios do not prove reliability for every dialogue.
  await expect(failures.nth(1)).toContainText("No check can force the call");
  await expect(page.locator("#failures .note")).toContainText(
    "do not establish reliability for arbitrary dialogue",
  );
});

test("the guarded orchestration page shows the WORKS26 talk", async ({
  page,
}) => {
  const path = "/research/guarded-orchestration/";
  // Without JavaScript every slide is already in the page.
  const html = await (await page.request.get(path)).text();
  expect(html.match(/\/img\/works26-talk\/slide-\d+\.webp/g)).toHaveLength(18);
  await page.goto(path);
  const deck = page.locator("[data-deck]");
  await expect(deck.locator("img").first()).toHaveAttribute(
    "alt",
    /^Slide 1 of 18\. Title slide: Guarded, State-Aware Orchestration/,
  );
  const count = deck.locator("[data-count]");
  await expect(count).toHaveText("1 / 18");
  await deck.getByRole("button", { name: "Next" }).click();
  await expect(count).toHaveText("2 / 18");
  await deck.locator("[data-track]").press("End");
  await expect(count).toHaveText("18 / 18");
  await expect(deck.getByRole("button", { name: "Next" })).toBeDisabled();
  const pdf = await page.request.get(
    "/slides/works26-guarded-orchestration.pdf",
  );
  expect(pdf.headers()["content-type"]).toContain("pdf");
  await expect(
    page.locator("#cite").getByRole("link", { name: "Slides (PDF)" }),
  ).toHaveAttribute("href", "/slides/works26-guarded-orchestration.pdf");
});

test("Kona pages animate the Kafka change and show no performance figures", async ({
  page,
}) => {
  await page.goto("/projects/kona-token-trade/");
  const kafka = page.locator("[data-kafka]");
  for (let i = 0; i < 5; i++)
    await kafka.getByRole("button", { name: "Next step" }).click();
  await expect(kafka.locator('[data-say="after"]')).toHaveText(
    "It reads the waiting event, and the trade completes.",
  );
  await expect(page.getByText(/\d+(\.\d+)?\s?%/)).toHaveCount(0);
  await page.goto("/projects/card-personalization/");
  await expect(page.getByText(/\d+(\.\d+)?\s?%/)).toHaveCount(0);
});

test("publications filter and offer citations", async ({ page }) => {
  await page.goto("/publications/");
  await page.getByRole("button", { name: "Software", exact: true }).click();
  await expect(page.locator(".pub:visible")).toHaveCount(1);
  await page.getByRole("button", { name: "All", exact: true }).click();
  await expect(page.locator(".pub:visible")).toHaveCount(6);
  await page.locator(".pub").first().getByText("Cite").click();
  await expect(page.locator(".pub").first().locator("pre")).toContainText(
    "@inproceedings{neom2026guarded",
  );
});

test("rating charts respond to the keyboard", async ({ page }) => {
  await page.goto("/about/");
  const chart = page.locator("[data-chart]").first();
  await chart.locator("svg").focus();
  await page.keyboard.press("Home");
  await expect(chart.locator("[data-readout]")).toContainText("Sep 2017");
  await expect(page.locator(".gallery img")).toHaveCount(3);
});

test("About links the profiles behind each number", async ({ page }) => {
  await page.goto("/about/");
  for (const href of [
    "https://codeforces.com/profile/Nieb_Hasan_077",
    "https://leetcode.com/u/Nieb_Hasan_077/",
    "https://www.codechef.com/users/nieb_hasan_077",
    "https://uhunt.onlinejudge.org/id/907200",
    "https://www.coursera.org/verify/P9HXYJD22SJM",
    "https://sites.mst.edu/marifuzzaman/",
  ])
    await expect(page.locator(`a[href="${href}"]`).first()).toBeAttached();
});

test("external links are HTTPS", async ({ page }) => {
  for (const path of pages) {
    await page.goto(path);
    const hrefs = await page
      .locator("a[href]")
      .evaluateAll((links) =>
        links.map((link) => link.getAttribute("href") ?? ""),
      );
    for (const href of hrefs)
      expect(href, `${path} links to ${href}`).toMatch(
        /^(\/|#|https:\/\/|mailto:)/,
      );
  }
});

test("CV offers the résumé and prints to one page", async ({ page }, info) => {
  await page.goto("/cv/");
  await expect(
    page.getByRole("link", { name: /download résumé/i }),
  ).toHaveAttribute("href", "/Nieb_Hasan_Neom_Resume.pdf");
  test.skip(
    info.project.name !== "chromium",
    "PDF output needs desktop Chromium",
  );
  await page.emulateMedia({ media: "print" });
  // Print only after the web fonts load: the fallback font is wider and would
  // push the CV onto a second page.
  await page.evaluate(() => document.fonts.ready);
  await expect(
    page.getByRole("heading", { name: "Nieb Hasan Neom" }),
  ).toBeVisible();
  const pdf = await page.pdf({
    preferCSSPageSize: true,
    printBackground: true,
  });
  const pageCount = (pdf.toString("latin1").match(/\/Type\s*\/Page[^s]/g) ?? [])
    .length;
  expect(pageCount).toBe(1);
});
