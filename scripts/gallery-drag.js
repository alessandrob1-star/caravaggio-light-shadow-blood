// Let visitors drag with a mouse or swipe between gallery items on touch screens.
document.querySelectorAll(".chapter-scroll").forEach(function (scroller) {
    // Move the gallery farther with a shorter mouse gesture.
    const dragSensitivity = 1.6;
    const touchSwipeDistance = 48;
    const items = Array.from(scroller.querySelectorAll(".gallery-artwork, .chapter-title-panel"));
    let drag = null;
    let suppressClick = false;
    let animationFrame = 0;

    // Stop an unfinished glide as soon as a new interaction begins.
    function stopGlide() {
        cancelAnimationFrame(animationFrame);
        animationFrame = 0;
        scroller.classList.remove("is-settling");
    }

    // Ease into the selected centre while keeping native snap disabled.
    function glideTo(destination) {
        const start = scroller.scrollLeft;
        const distance = destination - start;
        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (reduceMotion || Math.abs(distance) < 1) {
            scroller.scrollLeft = destination;
            scroller.classList.remove("is-settling");
            return;
        }

        // Scale the glide duration with distance while keeping short and long moves bounded.
        const duration = Math.min(650, Math.max(350, Math.abs(distance) * 0.5));
        const started = performance.now();

        // Move the gallery one animation frame closer to its destination along an ease-out curve.
        function step(now) {
            const progress = Math.min(1, (now - started) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            scroller.scrollLeft = start + distance * eased;

            if (progress < 1) {
                animationFrame = requestAnimationFrame(step);
            } else {
                animationFrame = 0;
                scroller.scrollLeft = destination;
                scroller.classList.remove("is-settling");
            }
        }

        animationFrame = requestAnimationFrame(step);
    }

    // Keep mouse controls clickable and wait for horizontal intent on touch screens.
    scroller.addEventListener("pointerdown", function (event) {
        const touch = event.pointerType === "touch";
        if (drag || !event.isPrimary || (event.pointerType !== "mouse" && !touch) || event.button !== 0) return;
        if (!touch && event.target.closest("button, a, input, select, textarea")) {
            stopGlide();
            return;
        }

        // Keep mouse drags in place when interrupting an existing glide.
        if (!touch) scroller.classList.add("is-dragging");
        stopGlide();
        suppressClick = false;
        drag = {
            pointerId: event.pointerId,
            touch,
            startX: event.clientX,
            startY: event.clientY,
            startScroll: scroller.scrollLeft,
            lastX: event.clientX,
            lastTime: performance.now(),
            velocity: 0,
            moved: false
        };
        if (!touch) event.preventDefault();
    });

    // Follow the pointer and retain its recent speed for a gentle release.
    scroller.addEventListener("pointermove", function (event) {
        if (!drag || event.pointerId !== drag.pointerId) return;
        const distance = event.clientX - drag.startX;

        if (!drag.moved) {
            if (drag.touch) {
                const verticalDistance = Math.abs(event.clientY - drag.startY);
                if (Math.max(Math.abs(distance), verticalDistance) < 10) return;
                if (verticalDistance >= Math.abs(distance)) {
                    drag = null;
                    return;
                }
            }
            // Require a minimum movement before capturing the pointer outside the gallery.
            if (Math.abs(distance) < 6) return;
            drag.moved = true;
            scroller.classList.add("is-dragging");
            scroller.setPointerCapture(event.pointerId);
        }

        // Smooth recent mouse speed samples for the release animation.
        if (!drag.touch) {
            const now = performance.now();
            const elapsed = Math.max(8, now - drag.lastTime);
            const speed = (drag.lastX - event.clientX) * dragSensitivity / elapsed;
            drag.velocity = drag.velocity * 0.6 + speed * 0.4;
            drag.lastTime = now;
        }
        drag.lastX = event.clientX;

        event.preventDefault();
        scroller.scrollLeft = drag.startScroll - distance * (drag.touch ? 1 : dragSensitivity);
    });

    // Find the item closest to a position measured from the current gallery centre.
    function nearestItem(offsets, position) {
        return offsets.reduce(function (nearest, offset, index) {
            return Math.abs(offset - position) < Math.abs(offsets[nearest] - position) ? index : nearest;
        }, 0);
    }

    // Advance one item for a touch swipe and use release speed for mouse dragging.
    function finishDrag(event) {
        if (!drag || (event.pointerId !== undefined && event.pointerId !== drag.pointerId)) return;
        const completedDrag = drag;
        drag = null;

        if (scroller.hasPointerCapture(completedDrag.pointerId)) {
            scroller.releasePointerCapture(completedDrag.pointerId);
        }
        if (!completedDrag.moved) {
            scroller.classList.remove("is-dragging");
            return;
        }

        // Discard momentum after cancellation or a pause, and cap the projected distance.
        const cancelled = event && (
            event.type === "pointercancel" || event.type === "blur"
        );
        const recentRelease = performance.now() - completedDrag.lastTime < 100;
        const momentum = !cancelled && recentRelease
            ? completedDrag.velocity * 180 : 0;
        const limit = scroller.clientWidth * 0.65;
        const projectedOffset = Math.max(-limit, Math.min(limit, momentum));
        const bounds = scroller.getBoundingClientRect();
        const centre = bounds.left + scroller.clientWidth / 2;
        const offsets = items.map(function (item) {
            const itemBounds = item.getBoundingClientRect();
            return itemBounds.left + itemBounds.width / 2 - centre;
        });
        let destinationIndex = nearestItem(offsets, projectedOffset);

        if (completedDrag.touch) {
            const startIndex = nearestItem(offsets, completedDrag.startScroll - scroller.scrollLeft);
            const distance = completedDrag.startX - completedDrag.lastX;
            const step = event.type === "pointerup" && Math.abs(distance) >= touchSwipeDistance
                ? Math.sign(distance) : 0;
            destinationIndex = Math.max(0, Math.min(items.length - 1, startIndex + step));
        }

        const destination = Math.max(0, Math.min(
            scroller.scrollWidth - scroller.clientWidth,
            scroller.scrollLeft + offsets[destinationIndex]
        ));
        scroller.classList.add("is-settling");
        scroller.classList.remove("is-dragging");
        glideTo(destination);

        // Prevent the drag release from becoming an unintended click.
        suppressClick = true;
        setTimeout(function () {
            suppressClick = false;
        }, 0);
    }

    // Finish a gesture even outside the gallery. Let wheel and keyboard input interrupt a glide.
    window.addEventListener("pointerup", finishDrag);
    scroller.addEventListener("pointercancel", finishDrag);
    scroller.addEventListener("lostpointercapture", function (event) {
        // A touched child loses its implicit capture when the gallery takes over.
        if (event.target === scroller) finishDrag(event);
    });
    window.addEventListener("blur", finishDrag);
    scroller.addEventListener("wheel", stopGlide, { passive: true });
    scroller.addEventListener("keydown", stopGlide);
    scroller.closest(".chapter").querySelector(".gallery-pagination").addEventListener(
        "pointerdown", stopGlide
    );

    // Cancel the click that ends a drag, so it does not activate a button.
    scroller.addEventListener("click", function (event) {
        if (!suppressClick) return;
        event.preventDefault();
        event.stopPropagation();
        suppressClick = false;
    }, true);

    // Prevent the browser from dragging the artwork image itself.
    scroller.addEventListener("dragstart", function (event) {
        event.preventDefault();
    });

    // Cancel dragging when navigation returns the gallery to its title.
    scroller.addEventListener("galleryreset", function () {
        const pointerId = drag ? drag.pointerId : null;
        drag = null;

        stopGlide();
        scroller.classList.remove("is-dragging");

        if (pointerId !== null && scroller.hasPointerCapture(pointerId)) {
            scroller.releasePointerCapture(pointerId);
        }
    });

    scroller.classList.add("is-draggable");
});
