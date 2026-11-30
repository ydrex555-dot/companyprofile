/* ==========================================================================
   DREX AI COMMUNITY - FASE 3: JAVASCRIPT (INTERAKTIVITAS)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    initMobileMenu();
    initPortfolioFilter();
    initStatsCounter();
    initContactForm();
});

/**
 * 1. Toggle Menu Navigasi Mobile
 */
function initMobileMenu() {
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");
    const navLinks = document.querySelectorAll(".nav-link");

    if (!menuToggle || !mainNav) return;

    const setMenuState = (isOpen) => {
        mainNav.classList.toggle("open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "Tutup" : "Menu";
    };

    menuToggle.addEventListener("click", () => {
        const isOpen = !mainNav.classList.contains("open");
        setMenuState(isOpen);
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => setMenuState(false));
    });
}

/**
 * 2. Filter Kategori Portofolio
 */
function initPortfolioFilter() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const portfolioCards = document.querySelectorAll(".portfolio-card");

    if (!filterButtons.length || !portfolioCards.length) return;

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const selectedFilter = button.dataset.filter;

            filterButtons.forEach((btn) => btn.classList.remove("active"));
            button.classList.add("active");

            portfolioCards.forEach((card) => {
                const cardCategory = card.dataset.category;
                const isMatch = selectedFilter === "all" || cardCategory === selectedFilter;
                card.style.display = isMatch ? "block" : "none";
            });
        });
    });
}

/**
 * 3. Animasi Angka Statistik Saat Terlihat di Layar
 */
function initStatsCounter() {
    const statValues = document.querySelectorAll(".stat-item dd[data-target]");
    if (!statValues.length) return;

    const animateValue = (el) => {
        const target = Number(el.dataset.target);
        const originalText = el.textContent.trim();
        const hasPlus = originalText.includes("+");
        const hasTahun = originalText.toLowerCase().includes("tahun");
        const duration = 1200;
        const startTime = performance.now();

        const formatNumber = (num) => {
            const formatted = num.toLocaleString("id-ID");
            if (hasPlus) return `${formatted}+`;
            if (hasTahun) return `${formatted} Tahun`;
            return formatted;
        };

        const step = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const current = Math.floor(progress * target);
            el.textContent = formatNumber(current);

            if (progress < 1) {
                requestAnimationFrame(step);
            } else {
                el.textContent = formatNumber(target);
            }
        };

        requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateValue(entry.target);
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.4 }
    );

    statValues.forEach((el) => observer.observe(el));
}

/**
 * 4. Validasi & Simulasi Pengiriman Form Kontak
 */
function initContactForm() {
    const form = document.getElementById("contact-form");
    const statusEl = document.getElementById("form-status");

    if (!form || !statusEl) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const service = form.service.options[form.service.selectedIndex].text;
        const message = form.message.value.trim();

        if (!name || !email || !message) {
            statusEl.style.color = "#ff3d56";
            statusEl.textContent = "Harap lengkapi semua kolom sebelum mengirim pesan.";
            return;
        }

        statusEl.style.color = "#4ade80";
        statusEl.textContent = `Terima kasih, ${name}! Pesan Anda mengenai layanan "${service}" telah kami terima.`;
        form.reset();
    });
}

