(() => {
    const section = document.getElementById("credits");
    const gallery = section.querySelector(".credits-horizontal-scroll");
    const panels = Array.from(gallery.querySelectorAll(".information-panel"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const pagination = document.createElement("div");
    pagination.className = "gallery-pagination information-pagination";
    pagination.setAttribute("role", "group");
    pagination.setAttribute("aria-labelledby", "credits-title");

    function scrollToPanel(index) {
        gallery.scrollTo({
            left: index * gallery.clientWidth,
            behavior: reducedMotion.matches ? "instant" : "smooth"
        });
    }

    const buttons = panels.map((panel, index) => {
        const heading = panel.querySelector("h2");
        const button = document.createElement("button");
        button.type = "button";
        button.className = "gallery-dot";
        button.setAttribute("aria-controls", panel.id);
        button.setAttribute("aria-labelledby", heading.id);
        button.addEventListener("click", () => {
            scrollToPanel(index);
            heading.tabIndex = -1;
            heading.focus({ preventScroll: true });
        });
        pagination.append(button);
        return button;
    });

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

    // Drag from the panel background without taking over text selection or links.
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

    gallery.addEventListener("pointermove", (event) => {
        if (!drag || drag.pointerId !== event.pointerId) return;
        const distance = event.clientX - drag.x;
        if (!drag.moving) {
            if (Math.abs(event.clientY - drag.y) > 8 && Math.abs(event.clientY - drag.y) > Math.abs(distance)) {
                drag = undefined;
                return;
            }
            if (Math.abs(distance) < 8) return;
            drag.moving = true;
            gallery.setPointerCapture(event.pointerId);
            gallery.classList.add("is-information-dragging");
            window.getSelection().removeAllRanges();
        }
        event.preventDefault();
        gallery.scrollLeft = drag.left - distance;
    });

    function finishDrag(event) {
        if (!drag || drag.pointerId !== event.pointerId) return;
        const { moving, left, x } = drag;
        drag = undefined;
        if (!moving) return;
        gallery.classList.remove("is-information-dragging");
        const width = gallery.clientWidth;
        const distance = x - event.clientX;
        const start = Math.round(left / width);
        const step = event.type === "pointerup" && Math.abs(distance) >= Math.min(96, width * 0.2)
            ? Math.sign(distance) : 0;
        scrollToPanel(Math.max(0, Math.min(panels.length - 1, start + step)));
    }

    window.addEventListener("pointerup", finishDrag);
    gallery.addEventListener("pointercancel", finishDrag);
    gallery.addEventListener("lostpointercapture", finishDrag);

    section.append(pagination);
    section.classList.add("has-information-pagination");
    gallery.addEventListener("scroll", updateCurrentPanel, { passive: true });
    window.addEventListener("resize", updateCurrentPanel);
    updateCurrentPanel();
})();
