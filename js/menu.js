document.addEventListener('DOMContentLoaded', (event) => {
    const refs = {
        // Schaltfläche zum Öffnen des Menüs
        openMenuBtn: document.querySelector("[data-menu-open]"),
       // Schaltfläche zum Schließen des Menüs
        closeMenuBtn: document.querySelector("[data-menu-close]"),
        menu: document.querySelector("[data-menu]"),
    };

    if (refs.openMenuBtn && refs.closeMenuBtn && refs.menu) {
        // Menü öffnen
        refs.openMenuBtn.addEventListener("click", toggleMenu);
        // Menü schließen
        refs.closeMenuBtn.addEventListener("click", toggleMenu);

        function toggleMenu() {
            // Sichtbarkeit des Menüs umschalten
            refs.menu.classList.toggle("is-hidden");
            // Möglichkeit zur Seitenbewegung umschalten
            document.body.classList.toggle("no-scroll");
        }
    } else {
        // Fehler, wenn Elemente nicht gefunden werden
        console.error("One or more elements not found");
    }
});