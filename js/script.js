
document.addEventListener("DOMContentLoaded", () => {
  // ------------------------------
  // Light / Dark Mode Toggle
  // ------------------------------

  const header = document.querySelector("body > header");

  if (header) {
    const controls = document.createElement("div");
    controls.className = "site-controls";

    const themeButton = document.createElement("button");
    themeButton.type = "button";
    themeButton.className = "theme-toggle";

    controls.appendChild(themeButton);
    header.prepend(controls);

    let savedTheme = "light";

    try {
      savedTheme = localStorage.getItem("cv-theme") || "light";
    } catch (error) {
      // Continue with the default theme if storage is unavailable.
    }

    const setTheme = (theme) => {
      document.documentElement.dataset.theme = theme;

      const isDark = theme === "dark";

      themeButton.textContent = isDark
        ? "☀ Light mode"
        : "☾ Dark mode";

      themeButton.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );

      themeButton.setAttribute("aria-pressed", String(isDark));

      try {
        localStorage.setItem("cv-theme", theme);
      } catch (error) {
        // The theme still works for the current page session.
      }
    };

    setTheme(savedTheme === "dark" ? "dark" : "light");

    themeButton.addEventListener("click", () => {
      const currentTheme = document.documentElement.dataset.theme;
      setTheme(currentTheme === "dark" ? "light" : "dark");
    });
  }

  // ------------------------------
  // Copy Email Button
  // ------------------------------

  const emailLink = document.querySelector(
    '#contact a[href="mailto:xhoiaa.b@gmail.com"]'
  );

  if (emailLink) {
    const copyButton = document.createElement("button");
    copyButton.type = "button";
    copyButton.className = "copy-email-button";
    copyButton.textContent = "Copy email";
    copyButton.setAttribute("aria-label", "Copy email address");

    const status = document.createElement("span");
    status.className = "copy-email-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");

    emailLink.insertAdjacentElement("afterend", copyButton);
    copyButton.insertAdjacentElement("afterend", status);

    const copyWithFallback = (email) => {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";

      document.body.appendChild(textarea);
      textarea.select();

      const successful = document.execCommand("copy");
      textarea.remove();

      return successful;
    };

    copyButton.addEventListener("click", async () => {
      const email = "xhoiaa.b@gmail.com";

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const successful = copyWithFallback(email);

          if (!successful) {
            throw new Error("Copy failed");
          }
        }

        status.textContent = "Email copied!";
      } catch (error) {
        status.textContent =
          "Unable to copy. Please copy the email manually.";
      }
    });
  }
});
