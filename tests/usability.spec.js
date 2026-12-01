const { expect, test } = require("@playwright/test");

test("layout and theme control fit common viewport widths without horizontal scrolling", async ({ page }) => {
  await page.goto("/");

  for (const width of [320, 375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: window.innerWidth,
    }));

    expect(dimensions.documentWidth, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(
      dimensions.viewportWidth,
    );
    await expect(page.getByRole("button", { name: "Switch to dark theme" })).toBeVisible();
  }
});

test("theme control and primary navigation have usable touch targets on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 812 });
  await page.goto("/");

  const themeToggle = page.getByRole("button", { name: "Switch to dark theme" });
  const contactLink = page.getByRole("link", { name: /Let’s connect/ });
  const toggleBox = await themeToggle.boundingBox();
  const contactBox = await contactLink.boundingBox();

  expect(toggleBox.width).toBeGreaterThanOrEqual(40);
  expect(toggleBox.height).toBeGreaterThanOrEqual(40);
  expect(contactBox.height).toBeGreaterThanOrEqual(40);
  await expect(contactLink).toBeVisible();
});

test("earlier experience can be expanded and collapsed", async ({ page }) => {
  await page.goto("/");
  const disclosure = page.getByText("Earlier experience", { exact: false });

  await disclosure.click();
  await expect(page.getByText("Help-desk Technician", { exact: false })).toBeVisible();
  await disclosure.click();
  await expect(page.getByText("Help-desk Technician", { exact: false })).toBeHidden();
});
