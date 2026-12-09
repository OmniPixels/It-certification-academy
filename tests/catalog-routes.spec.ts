import { expect, test } from "@playwright/test";
import { courses, courseTopics } from "../lib/content";

test("every mapped lesson has a loadable static route with its expected heading", async ({ request }) => {
  const topics = courses.flatMap(courseTopics);
  expect(topics.length).toBeGreaterThan(0);

  for (const { href, title } of topics) {
    const response = await request.get(href);
    expect(response.status(), href).toBe(200);
    const html = await response.text();
    expect(html, href).toContain(`<h1>${title}</h1>`);
    expect(html, href).toContain("lecture-copy");
    expect(html, href).toContain("Knowledge check");
    expect(html, href).toContain("Flashcards");
  }
});

test("Cisco lessons use the same reading and practice flow", async ({ page }) => {
  await page.goto("/courses/cisco-ccst/");
  await page.getByRole("link", { name: /Network security architecture Open lesson/ }).click();
  await expect(page.getByRole("heading", { name: "Network security architecture", level: 1 })).toBeVisible();
  await expect(page.locator("figure svg")).toBeVisible();
  const question = page.getByRole("group", { name: /detects suspicious traffic/ });
  await question.getByRole("radio", { name: "An intrusion detection system" }).check();
  await question.getByRole("button", { name: "Check answer" }).click();
  await expect(question.getByRole("status")).toContainText("Correct");
  await page.getByRole("heading", { name: "Flashcards" }).locator("..").locator("summary").click();
  await expect(page.locator("details[open] p").filter({ hasText: /Detection supplies a signal/ })).toBeVisible();
});
