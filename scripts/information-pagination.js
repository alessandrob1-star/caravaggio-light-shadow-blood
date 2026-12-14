// Build the footer's panel controls and handle mouse dragging on the same gallery.
(() => {
    const section = document.getElementById("credits");
    const gallery = section.querySelector(".credits-horizontal-scroll");
    // Read the available panels from the page so new panels receive a marker automatically.
    const panels = Array.from(gallery.querySelectorAll(".information-panel"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Match the gallery controls and give the button group the Credits heading as its label.
    const pagination = document.createElement("div");
    pagination.className = "gallery-pagination information-pagination";
    pagination.setAttribute("role", "group");
    pagination.setAttribute("aria-labelledby", "credits-title");

    // Each panel is one viewport of the gallery wide. Use the current width after resizing.
    function scrollToPanel(index) {
        gallery.scrollTo({
            left: index * gallery.clientWidth,
            behavior: reducedMotion.matches ? "instant" : "smooth"
        });
    }

    // Use real buttons and reference each heading so translated labels stay in sync.
    const buttons = panels.map((panel, index) => {
        const heading = panel.querySelector("h2");
        const button = document.createElement("button");
        button.type = "button";
        button.className = "gallery-dot";
        button.setAttribute("aria-controls", panel.id);
        button.setAttribute("aria-labelledby", heading.id);
        // Scroll to the panel of the activated dot.
        button.addEventListener("click", () => {
            scrollToPanel(index);
            // Announce the destination heading without interrupting the horizontal scroll.
            heading.tabIndex = -1;
            heading.focus({ preventScroll: true });
        });
        pagination.append(button);
        return button;
    });

    // Read the actual scroll position so arrows, dragging and touch also update the marker.
    function updateCurrentPanel() {
        if (!gallery.clientWidth) return;
        const index = Math.round(gallery.scrollLeft / gallery.clientWidth);
        buttons.forEach((button, position) => {
            if (position === index) {
                button.setAttribute("aria-current", "true");
            } else {
                button.removeAttribute("aria-current");
            }
        });
    }

    // Start only on background areas, leaving touch, text selection and links to the browser.
    let drag;
    gallery.addEventListener("pointerdown", (event) => {
        if (event.pointerType !== "mouse" || event.button !== 0 ||
            event.target.closest("a, button, form, p, h2, h3, h4, li, th, td, img")) return;
        drag = {
            pointerId: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            left: gallery.scrollLeft,
            moving: false
        };
    });

    // Drag the panels horizontally with the mouse.
    gallery.addEventListener("pointermove", (event) => {
        if (!drag || drag.pointerId !== event.pointerId) return;
        const distance = event.clientX - drag.x;
        if (!drag.moving) {
            // Wait for a horizontal gesture, then keep receiving events outside the gallery.
            if (Math.abs(event.clientY - drag.y) > 8 && Math.abs(event.clientY - drag.y) > Math.abs(distance)) {
                drag = undefined;
                return;
            }
            if (Math.abs(distance) < 8) return;
            drag.moving = true;
            gallery.setPointerCapture(event.pointerId);
            // Suspend snap and selection styles while the panel follows the pointer.
            gallery.classList.add("is-information-dragging");
            window.getSelection().removeAllRanges();
        }
        event.preventDefault();
        gallery.scrollLeft = drag.left - distance;
    });

    // Use one cleanup path for release, cancellation and lost pointer capture.
    function finishDrag(event) {
        if (!drag || drag.pointerId !== event.pointerId) return;
        const { moving, left, x } = drag;
        drag = undefined;
        if (!moving) return;
        gallery.classList.remove("is-information-dragging");
        const width = gallery.clientWidth;
        const distance = x - event.clientX;
        const start = Math.round(left / width);
        // Move at most one panel on release. A short or cancelled gesture returns to the start.
        const step = event.type === "pointerup" && Math.abs(distance) >= Math.min(96, width * 0.2)
            ? Math.sign(distance) : 0;
        scrollToPanel(Math.max(0, Math.min(panels.length - 1, start + step)));
    }

    // End the mouse drag when the button is released or the pointer is lost.
    window.addEventListener("pointerup", finishDrag);
    gallery.addEventListener("pointercancel", finishDrag);
    gallery.addEventListener("lostpointercapture", finishDrag);

    // Reserve room below the scroll area once the controls have been added to the page.
    section.append(pagination);
    section.classList.add("has-information-pagination");
    gallery.addEventListener("scroll", updateCurrentPanel, { passive: true });
    window.addEventListener("resize", updateCurrentPanel);
    updateCurrentPanel();
})();
