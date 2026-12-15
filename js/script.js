
document.addEventListener("DOMContentLoaded", () => {
    // --------------------------------
    // Light / Dark Mode Toggle
    // --------------------------------

    const themeButton = document.querySelector(".theme-toggle");

    if (themeButton) {
        const icon = themeButton.querySelector("span");

        const setTheme = (theme) => {
            const isDark = theme === "dark";

            document.documentElement.dataset.theme = theme;

            // Moon switches to dark mode; sun switches to light mode.
            icon.textContent = isDark ? "☀" : "☾";

            const label = isDark
                ? "Switch to light mode"
                : "Switch to dark mode";

            themeButton.setAttribute("aria-label", label);
            themeButton.setAttribute("title", label);
            themeButton.setAttribute("aria-pressed", String(isDark));

            try {
                localStorage.setItem("cv-theme", theme);
            } catch (error) {
                // Theme still works if local storage is unavailable.
            }
        };

        let savedTheme = "light";

        try {
            savedTheme = localStorage.getItem("cv-theme") || "light";
        } catch (error) {
            // Use light mode if storage is unavailable.
        }

        setTheme(savedTheme === "dark" ? "dark" : "light");

        themeButton.addEventListener("click", () => {
            const currentTheme =
                document.documentElement.dataset.theme;

            setTheme(currentTheme === "dark" ? "light" : "dark");
        });
    }

    // --------------------------------
    // Copy Email Button
    // --------------------------------

    const emailLink = document.querySelector(
        '#contact a[href="mailto:xhoiaa.b@gmail.com"]'
    );

    const copyButton = document.querySelector(".copy-email");

    const copyStatus = document.querySelector(".copy-feedback");

    if (emailLink && copyButton && copyStatus) {
        const email = emailLink.href.replace("mailto:", "");

        const copyWithFallback = (text) => {
            const textarea = document.createElement("textarea");

            textarea.value = text;
            textarea.setAttribute("readonly", "");
            textarea.style.position = "fixed";
            textarea.style.opacity = "0";

            document.body.appendChild(textarea);
            textarea.select();

            const successful = document.execCommand("copy");

            textarea.remove();

            return successful;
        };

        copyButton.addEventListener("click", async () => {
            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(email);
                } else {
                    const successful = copyWithFallback(email);

                    if (!successful) {
                        throw new Error("Copy failed");
                    }
                }

                copyStatus.textContent = "Email copied!";
            } catch (error) {
                copyStatus.textContent =
                    "Unable to copy. Please copy the email manually.";
            }
        });
    }
});
