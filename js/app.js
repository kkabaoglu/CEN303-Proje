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

    // Favori (Kaydedilenler) yönetimi - localStorage
    const getFavorites = () => {
        try {
            return JSON.parse(localStorage.getItem("favorites")) || [];
        } catch {
            return [];
        }
    };

    const toggleFavorite = (id) => {
        const favorites = getFavorites();
        const exists = favorites.includes(id);
        const updated = exists
            ? favorites.filter((favId) => favId !== id)
            : [...favorites, id];
        localStorage.setItem("favorites", JSON.stringify(updated));
        return !exists;
    };

    // Modal (Açılır inceleme penceresi)
    const modal = document.getElementById("review-modal");
    const modalClose = document.getElementById("modal-close");
    const modalTitle = document.getElementById("modal-title");
    const modalImg = document.getElementById("modal-img");
    const modalMeta = document.getElementById("modal-meta");
    const modalSummary = document.getElementById("modal-summary");
    const modalPros = document.getElementById("modal-pros");
    const modalCons = document.getElementById("modal-cons");

    const openReviewModal = (item) => {
        if (!modal) return;
        modalTitle.textContent = item.title;
        modalImg.src = item.image;
        modalImg.alt = item.title;
        modalMeta.textContent = `${item.category} · ★ ${item.rating} · ${item.price} · ${item.date}`;
        modalSummary.textContent = item.summary;

        modalPros.textContent = "";
        item.pros.forEach((pro) => {
            const li = document.createElement("li");
            li.textContent = pro;
            modalPros.appendChild(li);
        });

        modalCons.textContent = "";
        item.cons.forEach((con) => {
            const li = document.createElement("li");
            li.textContent = con;
            modalCons.appendChild(li);
        });

        modal.classList.add("is-open");
    };

    if (modal && modalClose) {
        modalClose.addEventListener("click", () => modal.classList.remove("is-open"));
        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                modal.classList.remove("is-open");
            }
        });
    }

    // Kart oluşturma (createElement + textContent)
    const createReviewCard = (item) => {
        const card = document.createElement("article");
        card.className = "card";

        const img = document.createElement("img");
        img.className = "card-img";
        img.src = item.image;
        img.alt = item.title;

        const title = document.createElement("h3");
        title.textContent = item.title;

        const meta = document.createElement("p");
        meta.className = "card-meta";
        meta.textContent = `${item.category} · ★ ${item.rating} · ${item.price}`;

        const summary = document.createElement("p");
        summary.textContent = item.summary;

        const actions = document.createElement("div");
        actions.className = "card-actions";

        const saveBtn = document.createElement("button");
        saveBtn.type = "button";
        saveBtn.className = "btn-secondary";
        const updateSaveBtn = (isSaved) => {
            saveBtn.textContent = isSaved ? "★ Kaydedildi" : "☆ Kaydet";
            saveBtn.classList.toggle("is-saved", isSaved);
        };
        updateSaveBtn(getFavorites().includes(item.id));
        saveBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const isNowSaved = toggleFavorite(item.id);
            updateSaveBtn(isNowSaved);
        });

        card.addEventListener("click", () => openReviewModal(item));

        actions.append(saveBtn);
        card.append(img, title, meta, summary, actions);
        return card;
    };

    // data.json'dan verileri çek (fetch + async/await)
    const featuredGrid = document.getElementById("featured-grid");
    const featuredStatus = document.getElementById("featured-status");

    const loadFeaturedReviews = async () => {
        if (!featuredGrid || !featuredStatus) return;
        try {
            featuredStatus.textContent = "İncelemeler yükleniyor...";
            const response = await fetch("data.json");
            if (!response.ok) {
                throw new Error("Veri yüklenemedi.");
            }
            const reviews = await response.json();
            const featured = reviews.filter((item) => item.featured);

            featuredStatus.textContent = "";
            featured.forEach((item) => {
                featuredGrid.appendChild(createReviewCard(item));
            });
        } catch (error) {
            featuredStatus.textContent = "İncelemeler yüklenirken bir hata oluştu. (Live Server ile açtığınızdan emin olun.)";
        }
    };

    loadFeaturedReviews();

    // Tüm incelemeler sayfası (incelemeler.html)
    const reviewsGrid = document.getElementById("reviews-grid");
    const reviewsStatus = document.getElementById("reviews-status");
    const searchInput = document.getElementById("search-input");
    const categoryFilters = document.getElementById("category-filters");

    const loadAllReviews = async () => {
        if (!reviewsGrid || !reviewsStatus) return;

        let allReviews = [];
        let activeCategory = "Hepsi";

        const renderFilteredReviews = () => {
            const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
            const favorites = getFavorites();

            const filtered = allReviews.filter((item) => {
                const matchesCategory =
                    activeCategory === "Hepsi" ||
                    (activeCategory === "Kaydettiklerim"
                        ? favorites.includes(item.id)
                        : item.category === activeCategory);

                const matchesQuery =
                    !query ||
                    item.title.toLowerCase().includes(query) ||
                    item.category.toLowerCase().includes(query) ||
                    item.summary.toLowerCase().includes(query);

                return matchesCategory && matchesQuery;
            });

            reviewsGrid.textContent = "";

            if (filtered.length === 0) {
                reviewsStatus.textContent = "Seçilen filtreye uygun inceleme bulunamadı.";
                return;
            }

            reviewsStatus.textContent = `${filtered.length} inceleme listeleniyor.`;
            filtered.forEach((item) => {
                reviewsGrid.appendChild(createReviewCard(item));
            });
        };

        const renderCategoryButtons = () => {
            if (!categoryFilters) return;
            categoryFilters.textContent = "";

            const uniqueCategories = [...new Set(allReviews.map((item) => item.category))];
            const categories = ["Hepsi", ...uniqueCategories, "Kaydettiklerim"];

            categories.forEach((cat) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = cat === activeCategory ? "filter-btn active" : "filter-btn";
                btn.dataset.category = cat;
                btn.textContent = cat === "Kaydettiklerim" ? "★ Kaydettiklerim" : cat;
                categoryFilters.appendChild(btn);
            });
        };

        try {
            reviewsStatus.textContent = "İncelemeler yükleniyor...";
            const response = await fetch("data.json");
            if (!response.ok) {
                throw new Error("Veri yüklenemedi.");
            }
            allReviews = await response.json();
            renderCategoryButtons();
            renderFilteredReviews();
        } catch (error) {
            reviewsStatus.textContent = "İncelemeler yüklenirken bir hata oluştu. (Live Server ile açtığınızdan emin olun.)";
            return;
        }

        if (searchInput) {
            searchInput.addEventListener("input", renderFilteredReviews);
        }

        if (categoryFilters) {
            categoryFilters.addEventListener("click", (e) => {
                const btn = e.target.closest(".filter-btn");
                if (!btn) return;

                categoryFilters.querySelectorAll(".filter-btn").forEach((b) => {
                    b.classList.remove("active");
                });
                btn.classList.add("active");
                activeCategory = btn.dataset.category;
                renderFilteredReviews();
            });
        }
    };

    loadAllReviews();
});
