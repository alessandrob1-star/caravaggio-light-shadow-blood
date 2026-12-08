// Keep the reversible arrow in sync with the Credits and Accessibility panels.
(() => {
    const gallery = document.querySelector(".credits-horizontal-scroll");
    const panels = Array.from(gallery.querySelectorAll(".information-panel"));
    const arrow = document.querySelector(".information-arrow");
    const creditsTitle = document.getElementById("credits-title");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Open Credits by default and honor a direct link to Accessibility.
    let selected = location.hash === "#accessibility" ? 0 : 1;

    // Align the selected panel to the gallery width and respect the reduced-motion preference.
    function moveTo(index, focus = false, instant = false) {
        selected = index;
        gallery.scrollTo({ left: gallery.clientWidth * index,
            behavior: instant || reducedMotion.matches ? "instant" : "smooth" });
        // Focus the destination heading without scrolling the surrounding page.
        if (focus) {
            const heading = panels[index].querySelector("h2");
            heading.tabIndex = -1;
            heading.focus({ preventScroll: true });
        }
    }

    // Use the actual scroll position to point the arrow toward the other panel.
    function sync() {
        selected = Math.round(gallery.scrollLeft / gallery.clientWidth);
        const target = selected === 0 ? 1 : 0;
        const heading = panels[target].querySelector("h2");
        arrow.classList.toggle("is-returning-to-credits", target === 1);
        arrow.setAttribute("aria-controls", panels[target].id);
        arrow.setAttribute("aria-labelledby", heading.id);
        arrow.lang = panels[target].lang;
    }

    // Handle the arrow, native horizontal scrolling and viewport changes.
    arrow.addEventListener("click", () => moveTo(selected === 0 ? 1 : 0, true));
    gallery.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", () => moveTo(selected, false, true));
    // Respond to links that target a specific information panel.
    window.addEventListener("hashchange", () => {
        if (location.hash === "#accessibility") moveTo(0);
        if (location.hash === "#credits") moveTo(1);
    });

    // Match the Credits control to its translated heading.
    function updateLabel() {
        panels[1].lang = document.getElementById("credits").lang;
        sync();
    }
    // Refresh arrow labels when translated headings change.
    const labelObserver = new MutationObserver(updateLabel);
    labelObserver.observe(creditsTitle, { childList: true, subtree: true });
    labelObserver.observe(document.getElementById("accessibility-title"), { childList: true, subtree: true });
    moveTo(selected, false, true);
    updateLabel();
    sync();
})();
