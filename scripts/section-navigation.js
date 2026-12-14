// Connect each boundary arrow to its preceding and following sections.
const sectionArrows = Array.from(document.querySelectorAll(".section-arrow"));
const sectionOrder = ["home", "preface", "light", "shadow", "blood", "credits"];
const creditsSection = document.getElementById("credits");

// Reverse boundary links after entering their following section.
function updateSectionArrows() {
    // Credits is outside the chapter detector, so check whether it covers the viewport midpoint.
    const creditsBounds = creditsSection.getBoundingClientRect();
    const creditsActive = creditsBounds.top <= window.innerHeight / 2 &&
        creditsBounds.bottom > window.innerHeight / 2;
    const currentIndex = creditsActive ? sectionOrder.indexOf("credits") :
        (activeChapter ? sectionOrder.indexOf(activeChapter.id) : 0);
    const root = document.documentElement;
    // Expose the active section to styles for its surrounding controls.
    root.dataset.activeSection = sectionOrder[currentIndex];

    // Keep the previous gallery's controls fully visible above centred Shadow.
    if (activeChapter && activeChapter.id === "shadow") {
        const edgeSpace = (window.innerHeight - activeChapter.offsetHeight) / 2;
        root.style.setProperty(
            "--shadow-top-control-shift", Math.max(16, 64 - edgeSpace) + "px"
        );
    }

    sectionArrows.forEach(function (arrow) {
        // Once the visitor crosses a boundary, its arrow leads back to the section above.
        const nextIndex = sectionOrder.indexOf(arrow.dataset.nextSection);
        const pointingUp = currentIndex >= nextIndex;
        const targetId = pointingUp
            ? arrow.dataset.previousSection : arrow.dataset.nextSection;

        arrow.classList.toggle("is-pointing-up", pointingUp);
        arrow.setAttribute("href", "#" + targetId);
        // Let the destination heading provide the link name and its reading language.
        arrow.setAttribute("aria-labelledby", targetId + "-title");
        arrow.lang = document.getElementById(targetId + "-title").closest("[lang]").lang;
    });
}

// Move to the section that each arrow links to.
sectionArrows.forEach(function (arrow) {
    arrow.addEventListener("click", function (event) {
        // Preserve standard link behaviour for modified clicks.
        if (event.button !== 0 || event.ctrlKey || event.metaKey ||
            event.shiftKey || event.altKey) return;

        event.preventDefault();
        const target = document.querySelector(arrow.getAttribute("href"));
        const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant" : "smooth";
        let destinationTitle;

        if (target.id === "home") {
            // Return to the opening title and video at the top of the page.
            window.scrollTo({ top: 0, behavior: behavior });
            destinationTitle = document.getElementById("home-title");
        } else if (target.id === "credits") {
            // Return the footer gallery to Credits before moving down from Blood.
            document.dispatchEvent(new Event("credits-section-enter"));
            target.scrollIntoView({ block: "start", behavior: behavior });
            destinationTitle = document.getElementById("credits-title");
        } else {
            const gallery = galleries.find(function (item) {
                return item.chapter === target;
            });

            // Return to a gallery's title before changing the vertical position.
            if (gallery) {
                showGalleryTitle(gallery);
            }
            target.scrollIntoView({ block: "center", behavior: behavior });
            destinationTitle = gallery
                ? gallery.title
                : document.getElementById(target.id + "-title");
        }

        // Move keyboard focus to the destination without a second scroll.
        destinationTitle.setAttribute("tabindex", "-1");
        destinationTitle.focus({ preventScroll: true });
    });
});

// Update after the section detector has processed each vertical scroll frame.
let sectionArrowFramePending = false;
window.addEventListener("scroll", function () {
    if (sectionArrowFramePending) return;
    sectionArrowFramePending = true;

    requestAnimationFrame(function () {
        sectionArrowFramePending = false;
        updateSectionArrows();
    });
}, { passive: true });

// Wait for the loaded fonts to settle the initial section geometry.
document.fonts.ready.then(updateSectionArrows);

// Recalculate control clearance when the viewport dimensions change.
window.addEventListener("resize", updateSectionArrows);

// Match each arrow label to the selected content language.
document.addEventListener("sitecontrolslanguagechange", updateSectionArrows);
