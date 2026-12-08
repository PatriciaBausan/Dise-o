
// =====================================
// PLANIFY - JAVASCRIPT
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // MENÚ RESPONSIVE
    // =====================================

    const navbar = document.querySelector("#mainNavbar");

    const navLinks = document.querySelectorAll(
        ".site-nav-links .nav-link"
    );

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            if (
                window.innerWidth < 992 &&
                navbar &&
                navbar.classList.contains("show")
            ) {

                const menu = bootstrap.Collapse.getOrCreateInstance(navbar);
                menu.hide();

            }

        });

    });


    // =====================================
    // ANIMACIÓN DE LAS TARJETAS
    // =====================================

    const cards = document.querySelectorAll(".event-card");

    cards.forEach(function (card) {

        card.addEventListener("mouseenter", function () {
            card.style.transform = "translateY(-5px)";
        });

        card.addEventListener("mouseleave", function () {
            card.style.transform = "translateY(0)";
        });

    });


    // =====================================
    // BUSCADOR Y FILTROS DE ACTIVIDADES
    // =====================================

    const searchInput = document.querySelector("#plan-search");
    const filterLabels = document.querySelectorAll(".filter-pill");
    const activityCards = document.querySelectorAll(
        ".event-grid .event-card"
    );

    // Comprobar que estamos en la página de actividades
    if (searchInput && filterLabels.length > 0) {

        // Aplicar filtros y búsqueda
        function applyFilters(category = "all") {

            const query = searchInput.value.trim().toLowerCase();

            activityCards.forEach(function (card) {

                const matchesCategory =
                    category === "all" ||
                    card.dataset.category === category;

                const matchesSearch =
                    !query ||
                    card.textContent.toLowerCase().includes(query);

                card.style.display =
                    matchesCategory && matchesSearch ? "" : "none";

            });

        }


        // Cambiar categoría al pulsar un filtro
        filterLabels.forEach(function (label) {

            label.addEventListener("click", function () {

                filterLabels.forEach(function (item) {
                    item.classList.remove("is-active");
                });

                label.classList.add("is-active");

                const category = label.htmlFor.replace("filter-", "");

                applyFilters(category);

            });

        });


        // Buscar actividades mientras se escribe
        searchInput.addEventListener("input", function () {

            const activeLabel = document.querySelector(
                ".filter-pill.is-active"
            );

            const category = activeLabel
                ? activeLabel.htmlFor.replace("filter-", "")
                : "all";

            applyFilters(category);

        });


        // Botón del buscador
        const searchButton = document.querySelector(".search-bar button");

        if (searchButton) {

            searchButton.addEventListener("click", function () {
                searchInput.focus();
            });

        }

    }

});
