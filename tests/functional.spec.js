const { expect, test } = require("@playwright/test");

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("starts in light mode and switches theme with an accessible state", async ({ page }) => {
  const toggle = page.getByRole("button", { name: "Switch to dark theme" });

  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await toggle.click();

  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("button", { name: "Switch to light theme" })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(16, 23, 21)");
});

test("remembers a selected theme after a reload", async ({ page }) => {
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await page.reload();

  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("button", { name: "Switch to light theme" })).toHaveAttribute("aria-pressed", "true");

  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await page.reload();

  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.getByRole("button", { name: "Switch to dark theme" })).toHaveAttribute("aria-pressed", "false");
});

test("navigation links take visitors to the relevant page sections", async ({ page }) => {
  await page.getByRole("link", { name: "Experience", exact: true }).click();
  await expect(page).toHaveURL(/#experience$/);
  await expect(page.getByRole("heading", { name: "Experience shaped across industries." })).toBeVisible();
});

test("contact links use the supplied email and LinkedIn profile", async ({ page }) => {
  await expect(page.getByRole("link", { name: "Email Gustavo" })).toHaveAttribute(
    "href",
    "mailto:gustavohxavierdasilva@gmail.com",
  );
  await expect(page.getByRole("link", { name: "Connect on LinkedIn" })).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/gustavo-da-silva/",
  );
});

test("loads the SVG favicon referenced by the page", async ({ page }) => {
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute("href", "favicon.svg");

  const iconUrl = new URL("favicon.svg", page.url()).toString();
  const response = await page.request.get(iconUrl);

  expect(response.ok()).toBeTruthy();
  expect(response.headers()["content-type"]).toContain("image/svg+xml");
});
