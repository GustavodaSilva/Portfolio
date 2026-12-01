const assert = require("node:assert/strict");
const test = require("node:test");
const {
  getTogglePresentation,
  nextTheme,
  normalizeTheme,
  readSavedTheme,
  saveTheme,
  STORAGE_KEY,
} = require("../../theme.js");

test("normalizes unknown theme values to the light default", () => {
  assert.equal(normalizeTheme("dark"), "dark");
  assert.equal(normalizeTheme("light"), "light");
  assert.equal(normalizeTheme("system"), "light");
  assert.equal(normalizeTheme(null), "light");
});

test("switches between light and dark themes", () => {
  assert.equal(nextTheme("light"), "dark");
  assert.equal(nextTheme("dark"), "light");
  assert.equal(nextTheme("unknown"), "dark");
});

test("describes the next available theme and active state", () => {
  assert.deepEqual(getTogglePresentation("light"), {
    label: "Dark",
    action: "Switch to dark theme",
    pressed: false,
  });
  assert.deepEqual(getTogglePresentation("dark"), {
    label: "Light",
    action: "Switch to light theme",
    pressed: true,
  });
});

test("reads and saves supported theme preferences", () => {
  const values = new Map([[STORAGE_KEY, "dark"]]);
  const storage = {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };

  assert.equal(readSavedTheme(storage), "dark");
  assert.equal(saveTheme("light", storage), true);
  assert.equal(readSavedTheme(storage), "light");
});
