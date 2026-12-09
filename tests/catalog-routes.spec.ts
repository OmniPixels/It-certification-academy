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
  }
});
