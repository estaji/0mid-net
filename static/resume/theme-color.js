(function () {
  const themeToggle = document.querySelector("[data-theme-toggle]");
  const themeIcon = document.getElementById("icon-sun-moon");
  const root = document.documentElement;

  function applyTheme(theme) {
    root.dataset.bsTheme = theme;

    if (themeIcon) {
      themeIcon.className = theme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-fill";
    }

    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
      themeToggle.setAttribute("title", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    }
  }

  applyTheme(root.dataset.bsTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const newTheme = root.dataset.bsTheme === "dark" ? "light" : "dark";
      const secureAttribute = window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `site_theme=${newTheme}; Max-Age=31536000; Path=/; SameSite=Lax${secureAttribute}`;
      applyTheme(newTheme);
    });
  }
})();
