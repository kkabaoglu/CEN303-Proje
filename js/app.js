document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");
    const themeToggle = document.getElementById("theme-toggle");

    // Kaydedilmiş temayı uygula
    const applyTheme = (isDark) => {
        document.documentElement.classList.toggle("dark-mode", isDark);
        document.body.classList.toggle("dark-mode", isDark);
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
    const modalNoteBox = document.getElementById("modal-note-box");
    const modalNote = document.getElementById("modal-note");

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

        if (modalNoteBox && modalNote) {
            const noteText = item.reviewNote ? item.reviewNote.trim() : "";
            modalNote.textContent = noteText;
            modalNoteBox.classList.toggle("is-hidden", !noteText);
        }

        modal.classList.add("is-open");
    };

    if (modal && modalClose) {
        modalClose.addEventListener("click", () => modal.classList.remove("is-open"));
        modal.addEventListener("click", (e) => {
            if (e.target === modal) {
                modal.classList.remove("is-open");
            }
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && modal.classList.contains("is-open")) {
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
            saveBtn.textContent = isSaved ? "Kaydedildi" : "Kaydet";
            saveBtn.classList.toggle("is-saved", isSaved);
        };
        updateSaveBtn(getFavorites().includes(item.id));
        saveBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const isNowSaved = toggleFavorite(item.id);
            updateSaveBtn(isNowSaved);
        });

        card.tabIndex = 0;
        card.addEventListener("click", () => openReviewModal(item));
        card.addEventListener("keydown", (e) => {
            if (e.target !== card) return;
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openReviewModal(item);
            }
        });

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
    const sortDropdown = document.getElementById("sort-dropdown");
    const sortToggle = document.getElementById("sort-toggle");
    const sortLabel = document.getElementById("sort-label");
    const sortMenu = document.getElementById("sort-menu");
    const categoryFilters = document.getElementById("category-filters");

    const loadAllReviews = async () => {
        if (!reviewsGrid || !reviewsStatus) return;

        let allReviews = [];
        let activeCategory = "Hepsi";
        let activeSort = "default";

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

            const parsePrice = (priceStr) => Number(String(priceStr).replace(/[^\d]/g, "")) || 0;

            if (activeSort === "rating-desc") {
                filtered.sort((a, b) => b.rating - a.rating);
            } else if (activeSort === "rating-asc") {
                filtered.sort((a, b) => a.rating - b.rating);
            } else if (activeSort === "date-desc") {
                filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
            } else if (activeSort === "date-asc") {
                filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
            } else if (activeSort === "price-asc") {
                filtered.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
            } else if (activeSort === "price-desc") {
                filtered.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
            }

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
                btn.textContent = cat;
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

        if (sortDropdown && sortToggle && sortMenu && sortLabel) {
            sortToggle.addEventListener("click", () => {
                const isOpen = sortMenu.classList.toggle("is-open");
                sortToggle.setAttribute("aria-expanded", String(isOpen));
            });

            sortMenu.addEventListener("click", (e) => {
                const option = e.target.closest(".sort-option");
                if (!option) return;

                sortMenu.querySelectorAll(".sort-option").forEach((o) => {
                    o.classList.remove("active");
                });
                option.classList.add("active");
                activeSort = option.dataset.value;
                sortLabel.textContent = option.textContent;
                sortMenu.classList.remove("is-open");
                sortToggle.setAttribute("aria-expanded", "false");
                renderFilteredReviews();
            });

            document.addEventListener("click", (e) => {
                if (!sortDropdown.contains(e.target)) {
                    sortMenu.classList.remove("is-open");
                    sortToggle.setAttribute("aria-expanded", "false");
                }
            });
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

    // İletişim Formu (iletisim.html)
    const contactForm = document.getElementById("contact-form");
    const suggestionsList = document.getElementById("suggestions-list");

    const getSuggestions = () => {
        try {
            return JSON.parse(localStorage.getItem("messages")) || [];
        } catch {
            return [];
        }
    };

    const renderSuggestions = () => {
        if (!suggestionsList) return;
        const suggestions = getSuggestions();
        suggestionsList.textContent = "";

        if (suggestions.length === 0) {
            const emptyMsg = document.createElement("p");
            emptyMsg.className = "status-message";
            emptyMsg.textContent = "Henüz gönderilmiş bir mesaj yok.";
            suggestionsList.appendChild(emptyMsg);
            return;
        }

        suggestions.forEach((item) => {
            const box = document.createElement("article");
            box.className = "suggestion-item";

            const title = document.createElement("h3");
            title.textContent = item.subject;

            const meta = document.createElement("p");
            meta.className = "card-meta";
            meta.textContent = `Gönderen: ${item.name} · ${item.date}`;

            const msg = document.createElement("p");
            msg.textContent = item.message;

            box.append(title, meta, msg);
            suggestionsList.appendChild(box);
        });
    };

    if (contactForm) {
        renderSuggestions();

        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const nameInput = document.getElementById("name");
            const emailInput = document.getElementById("email");
            const subjectInput = document.getElementById("subject");
            const messageInput = document.getElementById("message");
            const feedback = document.getElementById("form-feedback");

            const errorName = document.getElementById("error-name");
            const errorEmail = document.getElementById("error-email");
            const errorSubject = document.getElementById("error-subject");
            const errorMessage = document.getElementById("error-message");

            // Önceki hataları temizle
            [errorName, errorEmail, errorSubject, errorMessage].forEach((el) => {
                if (el) el.textContent = "";
            });
            [nameInput, emailInput, subjectInput, messageInput].forEach((el) => {
                if (el) el.classList.remove("input-error");
            });
            if (feedback) feedback.textContent = "";

            let isValid = true;

            const nameVal = nameInput.value.trim();
            if (nameVal.length < 2) {
                errorName.textContent = "Adınız en az 2 karakter olmalıdır.";
                nameInput.classList.add("input-error");
                isValid = false;
            }

            const emailVal = emailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailVal)) {
                errorEmail.textContent = "Geçerli bir e-posta adresi girin.";
                emailInput.classList.add("input-error");
                isValid = false;
            }

            const subjectVal = subjectInput.value.trim();
            if (subjectVal.length < 3) {
                errorSubject.textContent = "Konu en az 3 karakter olmalıdır.";
                subjectInput.classList.add("input-error");
                isValid = false;
            }

            const messageVal = messageInput.value.trim();
            if (messageVal.length < 10) {
                errorMessage.textContent = "Mesajınız en az 10 karakter olmalıdır.";
                messageInput.classList.add("input-error");
                isValid = false;
            }

            if (!isValid) return;

            const newMessage = {
                name: nameVal,
                email: emailVal,
                subject: subjectVal,
                message: messageVal,
                date: new Date().toLocaleDateString("tr-TR")
            };

            const messages = [newMessage, ...getSuggestions()];
            localStorage.setItem("messages", JSON.stringify(messages));

            feedback.textContent = "Teşekkürler! Mesajınız başarıyla alındı.";
            contactForm.reset();
            renderSuggestions();
        });
    }
});
