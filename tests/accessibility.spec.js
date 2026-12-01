const AxeBuilder = require("@axe-core/playwright").default;
const { expect, test } = require("@playwright/test");

test("page meets WCAG 2.1 AA checks in both themes", async ({ page }) => {
  await page.goto("/");
  await page.addStyleTag({
    content: "*, *::before, *::after { transition: none !important; }",
  });

  for (const theme of ["light", "dark"]) {
    if (theme === "dark") {
      await page.getByRole("button", { name: "Switch to dark theme" }).click();
    }

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"])
      .analyze();

    const violations = results.violations.flatMap((violation) =>
      violation.nodes.map((node) => `${violation.id}: ${node.target.join(", ")}`),
    );
    expect(violations, `${theme} theme accessibility violations:\n${violations.join("\n")}`).toEqual([]);
  }
});

test("theme toggle works from the keyboard and announces its state", async ({ page }) => {
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Switch to dark theme" });

  await toggle.focus();
  await expect(toggle).toBeFocused();
  await page.keyboard.press("Enter");

  await expect(page.getByRole("button", { name: "Switch to light theme" })).toHaveAttribute("aria-pressed", "true");
});
