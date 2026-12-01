(function (global, createThemeApi) {
  const themeApi = createThemeApi();

  if (typeof module === "object" && module.exports) {
    module.exports = themeApi;
  }

  if (!global || !global.document) {
    return;
  }

  const storageProvider = () => global.localStorage;
  const document = global.document;
  document.documentElement.dataset.theme = themeApi.readSavedTheme(storageProvider);

  const initialize = () => themeApi.bindThemeToggle(document, storageProvider);
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})(typeof window === "undefined" ? null : window, function () {
  "use strict";

  const DEFAULT_THEME = "light";
  const STORAGE_KEY = "portfolio-theme";

  function normalizeTheme(theme) {
    return theme === "dark" ? "dark" : DEFAULT_THEME;
  }

  function nextTheme(theme) {
    return normalizeTheme(theme) === "dark" ? "light" : "dark";
  }

  function getTogglePresentation(theme) {
    const activeTheme = normalizeTheme(theme);
    const next = nextTheme(activeTheme);

    return {
      label: next === "dark" ? "Dark" : "Light",
      action: `Switch to ${next} theme`,
      pressed: activeTheme === "dark",
    };
  }

  function getStorage(storageProvider) {
    return typeof storageProvider === "function" ? storageProvider() : storageProvider;
  }

  function readSavedTheme(storageProvider) {
    try {
      const storage = getStorage(storageProvider);
      if (!storage || typeof storage.getItem !== "function") {
        return DEFAULT_THEME;
      }

      return normalizeTheme(storage.getItem(STORAGE_KEY));
    } catch (error) {
      console.warn("Could not read the saved theme; using the light theme.", error);
      return DEFAULT_THEME;
    }
  }

  function saveTheme(theme, storageProvider) {
    try {
      const storage = getStorage(storageProvider);
      if (!storage || typeof storage.setItem !== "function") {
        throw new Error("Theme storage is unavailable.");
      }

      storage.setItem(STORAGE_KEY, normalizeTheme(theme));
      return true;
    } catch (error) {
      console.warn("Could not save the theme preference; the choice applies for this visit.", error);
      return false;
    }
  }

  function updateThemeControl(button, theme) {
    const label = button.querySelector(".theme-toggle-label");
    if (!label) {
      throw new Error("The theme toggle label is missing.");
    }

    const presentation = getTogglePresentation(theme);
    button.setAttribute("aria-label", presentation.action);
    button.setAttribute("aria-pressed", String(presentation.pressed));
    button.setAttribute("title", presentation.action);
    label.textContent = presentation.label;
  }

  function bindThemeToggle(document, storageProvider) {
    const root = document.documentElement;
    const button = document.getElementById("theme-toggle");
    if (!button) {
      throw new Error("The theme toggle button was not found.");
    }

    let activeTheme = normalizeTheme(root.dataset.theme);
    updateThemeControl(button, activeTheme);

    button.addEventListener("click", function () {
      activeTheme = nextTheme(activeTheme);
      root.dataset.theme = activeTheme;
      updateThemeControl(button, activeTheme);
      saveTheme(activeTheme, storageProvider);
    });
  }

  return Object.freeze({
    DEFAULT_THEME,
    STORAGE_KEY,
    bindThemeToggle,
    getTogglePresentation,
    nextTheme,
    normalizeTheme,
    readSavedTheme,
    saveTheme,
  });
});
