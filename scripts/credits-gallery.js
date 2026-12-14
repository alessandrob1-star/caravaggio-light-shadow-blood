// Coordinate the arrows and Guest Book cover across the three information panels.
(() => {
    const gallery = document.querySelector(".credits-horizontal-scroll");
    const panels = Array.from(gallery.querySelectorAll(".information-panel"));
    const previousArrow = document.getElementById("information-previous");
    const nextArrow = document.getElementById("information-next");
    const creditsTitle = document.getElementById("credits-title");
    const guestbookCover = document.querySelector(".guestbook-cover");
    const section = document.getElementById("credits");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Open Credits by default and honor direct links to the side panels.
    let selected = location.hash === "#accessibility" ? 0 :
        location.hash === "#guestbook" ? 2 : 1;
    let settleTimer;
    let sectionWasAbove = false;
    let sectionWasActive = false;
    // Collect every element that scrolls vertically inside the three panels.
    const panelScrollers = Array.from(gallery.querySelectorAll(
        ".information-panel-scroll, .guestbook-panel-scroll, .guestbook-page"));

    // Close the cover without playing the animation in reverse.
    function closeCover() {
        guestbookCover.classList.add("is-resetting");
        guestbookCover.classList.remove("is-open");
    }

    // Open the cover only when the information section is visible.
    function openCover() {
        const bounds = section.getBoundingClientRect();
        if (bounds.top >= window.innerHeight || bounds.bottom <= 0) return;
        if (!guestbookCover.classList.contains("is-open")) {
            // Apply the closed cover state before restarting its transition.
            void guestbookCover.offsetWidth;
            guestbookCover.classList.remove("is-resetting");
            guestbookCover.classList.add("is-open");
        }
    }

    // Mark the settled panel and update both arrows for its neighbors.
    function selectPanel(index) {
        const changed = index !== selected;
        selected = index;
        panels.forEach((panel, panelIndex) => {
            panel.classList.toggle("is-current", panelIndex === selected);
        });
        if (changed || selected !== 2) closeCover();

        configureArrow(previousArrow, selected - 1, false);
        configureArrow(nextArrow, selected + 1, true);
    }

    // Hide arrows at the ends and use the destination heading as the accessible name.
    function configureArrow(arrow, target, pointsRight) {
        const available = target >= 0 && target < panels.length;
        arrow.hidden = !available;
        if (!available) return;
        const heading = panels[target].querySelector("h2");
        arrow.classList.toggle("is-pointing-right", pointsRight);
        arrow.setAttribute("aria-controls", panels[target].id);
        arrow.setAttribute("aria-labelledby", heading.id);
        arrow.lang = panels[target].lang;
    }

    // Align the selected panel to the gallery width and respect the reduced-motion preference.
    function moveTo(index, focus = false, instant = false) {
        index = Math.max(0, Math.min(panels.length - 1, index));
        closeCover();
        gallery.scrollTo({ left: gallery.clientWidth * index,
            behavior: instant || reducedMotion.matches ? "instant" : "smooth" });
        // Focus the destination heading without scrolling the surrounding page.
        if (focus) {
            const heading = panels[index].querySelector("h2");
            heading.tabIndex = -1;
            heading.focus({ preventScroll: true });
        }
        sync();
    }

    // Wait for scrolling to settle at a panel before updating arrows or opening the book.
    function sync() {
        clearTimeout(settleTimer);
        settleTimer = setTimeout(() => {
            const index = Math.max(0, Math.min(panels.length - 1,
                Math.round(gallery.scrollLeft / gallery.clientWidth)));
            if (Math.abs(gallery.scrollLeft - gallery.clientWidth * index) > 1) return;
            selectPanel(index);
            if (index === 2) openCover();
        }, 120);
    }

    // Move between the panels with the side arrows and keep the selection in step with scrolling and resizing.
    previousArrow.addEventListener("click", () => moveTo(selected - 1, true));
    nextArrow.addEventListener("click", () => moveTo(selected + 1, true));
    gallery.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", () => moveTo(selected, false, true));
    // Respond to links that target a specific information panel.
    window.addEventListener("hashchange", () => {
        if (location.hash === "#accessibility") moveTo(0);
        if (location.hash === "#guestbook") moveTo(2);
        if (location.hash === "#credits") moveTo(1);
    });
    // Boundary-arrow navigation from Blood always lands on Credits.
    document.addEventListener("credits-section-enter", () => moveTo(1, false, true));

    // Wheel navigation into the footer also returns to Credits.
    function syncVerticalEntry() {
        const bounds = section.getBoundingClientRect();
        const aboveSection = bounds.top >= window.innerHeight;
        if (aboveSection) closeCover();
        if (sectionWasAbove && !aboveSection && bounds.bottom > 0) {
            moveTo(1, false, true);
        }
        sectionWasAbove = aboveSection;

        // Restore Credits and the top of every panel once the section no longer fills the view.
        const sectionActive = bounds.top <= window.innerHeight / 2 &&
            bounds.bottom > window.innerHeight / 2;
        if (sectionWasActive && !sectionActive) {
            panelScrollers.forEach((scroller) => { scroller.scrollTop = 0; });
            if (selected !== 1) moveTo(1, false, true);
        }
        sectionWasActive = sectionActive;
    }
    // Check the vertical position of the section on every page scroll.
    window.addEventListener("scroll", syncVerticalEntry, { passive: true });

    // Match the Credits panel language and refresh the arrow labels.
    function updateLabels() {
        panels[1].lang = document.getElementById("credits").lang;
        sync();
    }
    // Refresh arrow labels when translated headings change.
    const labelObserver = new MutationObserver(updateLabels);
    labelObserver.observe(creditsTitle, { childList: true, subtree: true });
    labelObserver.observe(document.getElementById("accessibility-title"), { childList: true, subtree: true });
    moveTo(selected, false, true);
    syncVerticalEntry();
    updateLabels();
})();
