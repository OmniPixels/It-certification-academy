import { expect, test } from "@playwright/test";

const lesson = "/courses/isc2-cc/security-principles/cia-triad/";

test("catalog, lesson graphics, practice and local progress", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Courses", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "View syllabus" })).toHaveCount(4);
  await page.getByRole("link", { name: "Continue learning" }).click();
  await expect(page).toHaveURL(lesson);
  await expect(page.getByRole("heading", { name: "The CIA triad", level: 1 })).toBeVisible();
  const image = page.getByRole("img", { name: /A triangle places confidentiality/ });
  await expect(image).toBeVisible();
  expect(await image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator("figure svg")).toBeVisible({ timeout: 15_000 });
  const widths = await page.evaluate(() => ({ content: document.body.scrollWidth, viewport: innerWidth }));
  expect(widths.content).toBeLessThanOrEqual(widths.viewport);

  const question = page.getByRole("group", { name: /sends an accurate patron spreadsheet/ });
  await question.getByRole("radio", { name: "Confidentiality" }).check();
  await question.getByRole("button", { name: "Check answer" }).click();
  await expect(question.getByRole("status")).toContainText("Correct");

  await page.getByRole("button", { name: "Bookmark", exact: true }).click();
  await expect(page.getByRole("button", { name: "Bookmarked", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Mark complete" }).click();
  await expect(page.getByRole("button", { name: "✓ Complete" })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("button", { name: "✓ Complete" })).toBeVisible();
  await page.getByRole("link", { name: "Review", exact: true }).click();
  await expect(page.getByRole("link", { name: /The CIA triad Complete/ })).toBeVisible();
});

test("speech events advance and persist active paragraph, with pause, stop and cancellation", async ({ page }) => {
  await page.addInitScript(() => {
    const sink = globalThis as unknown as {
      academyEnded?: (() => void) | null;
      academyPaused?: boolean;
      academyText?: string;
    };
    const synth = new EventTarget();
    Object.assign(synth, {
      getVoices: () => [],
      speak: (line: SpeechSynthesisUtterance) => {
        sink.academyText = line.text;
        sink.academyEnded = () => line.onend?.call(line, {} as SpeechSynthesisEvent);
        queueMicrotask(() => line.onstart?.call(line, {} as SpeechSynthesisEvent));
      },
      cancel: () => {},
      pause: () => { sink.academyPaused = true; },
      resume: () => { sink.academyPaused = false; },
    });
    Object.defineProperty(window, "speechSynthesis", { value: synth });
  });
  await page.goto(lesson);
  await page.getByRole("button", { name: "Listen" }).click();
  await expect(page.locator("[data-speaking=true]")).toContainText("Learning objectives");
  const paused = page.getByRole("button", { name: "Pause" });
  await paused.click();
  await expect(page.getByRole("button", { name: "Resume" })).toBeVisible();
  await page.getByRole("button", { name: "Resume" }).click();
  await page.evaluate(() => (globalThis as unknown as { academyEnded: () => void }).academyEnded());
  await expect(page.locator("[data-speaking=true]")).toContainText("By the end of this lesson");
  await page.getByRole("button", { name: "Stop" }).click();
  await page.evaluate(() => (globalThis as unknown as { academyEnded: () => void }).academyEnded());
  await expect(page.locator("[data-speaking=true]")).toHaveCount(0);
  await page.reload();
  await expect(page.getByText(/^2 \/ \d+ blocks$/)).toBeVisible();
});

test("shared reading carries across courses with an independent CC extension", async ({ page }) => {
  const sc = "/courses/sc-900/security-compliance-identity/authentication/";
  const cc = "/courses/isc2-cc/security-principles/authentication/";
  await page.goto(sc);
  await page.getByRole("button", { name: "Mark complete" }).click();
  await expect(page.getByRole("button", { name: "✓ Complete" })).toBeVisible();
  await page.goto(cc);
  await expect(page.getByRole("button", { name: "Skip to new material" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Mark complete" })).toBeVisible();
  await page.getByRole("button", { name: "Skip to new material" }).click();
  await expect(page.locator(":focus")).toContainText("ISC2 CC focus");
  await page.getByRole("button", { name: "Mark complete" }).click();
  await expect(page.getByRole("button", { name: "✓ Complete" })).toBeVisible();
});
