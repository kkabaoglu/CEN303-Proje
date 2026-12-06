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
});
