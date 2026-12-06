document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const themeToggle = document.getElementById("theme-toggle");
    const siteLogo = document.getElementById("site-logo");

    // Kaydedilmiş temayı uygula
    const applyTheme = (isDark) => {
        document.body.classList.toggle("dark-mode", isDark);
        if (themeToggle) {
            themeToggle.textContent = isDark ? "🌙" : "☀️";
        }
        if (siteLogo) {
            siteLogo.src = isDark ? "img/logo-dark.png" : "img/logo.png";
        }
    };

    const savedTheme = localStorage.getItem("theme");
    applyTheme(savedTheme === "dark");

    // Mobil menü aç/kapa
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("is-open");
        });
    }

    // Karanlık / aydınlık mod değiştir
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const isDark = !document.body.classList.contains("dark-mode");
            applyTheme(isDark);
            localStorage.setItem("theme", isDark ? "dark" : "light");
        });
    }

    // Soldan açılıp kapanan aside paneli
    const asideToggle = document.getElementById("aside-toggle");
    const asidePanel = document.getElementById("aside-panel");
    const asideBackdrop = document.getElementById("aside-backdrop");
    const mainLayout = document.getElementById("main-layout");

    if (asideToggle && asidePanel && asideBackdrop) {
        const toggleAside = (open) => {
            asidePanel.classList.toggle("is-open", open);
            asideBackdrop.classList.toggle("is-open", open);
            if (mainLayout) {
                mainLayout.classList.toggle("aside-open", open);
            }
        };

        asideToggle.addEventListener("click", () => {
            toggleAside(!asidePanel.classList.contains("is-open"));
        });

        asideBackdrop.addEventListener("click", () => toggleAside(false));
    }
});
