(() => {
    const form = document.getElementById("guestbook-form");
    if (!form) return;

    // Route local HTTP previews through the same-origin proxy and hosted pages through the configured endpoint.
    const localHosts = new Set(["localhost", "127.0.0.1"]);
    const apiUrl = window.location.protocol === "http:" && localHosts.has(window.location.hostname)
        ? new URL("/api/guestbook", window.location.origin).toString()
        : form.dataset.endpoint;
    const firstName = document.getElementById("guestbook-first-name");
    const lastName = document.getElementById("guestbook-last-name");
    const submitButton = document.getElementById("guestbook-submit");
    const status = document.getElementById("guestbook-status");
    const entries = document.getElementById("guestbook-entries");
    const lettersOnly = /^\p{L}+$/u;

    // Use UTC so the displayed day agrees with the date recorded by the server.
    function formattedDate(isoDate) {
        const parts = new Intl.DateTimeFormat("en-US", {
            month: "long",
            day: "2-digit",
            year: "numeric",
            timeZone: "UTC"
        }).formatToParts(new Date(isoDate));
        const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
        return `${values.month} ${values.day} ${values.year}`;
    }

    // Render signatures as text and retain the original timestamp in the time element.
    function renderEntries(items) {
        entries.replaceChildren();
        for (const item of items) {
            const row = document.createElement("li");
            row.className = "guestbook-entry";
            const name = document.createElement("span");
            name.className = "guestbook-entry-name";
            name.textContent = `${item.first_name} ${item.last_name}`;
            const date = document.createElement("time");
            date.className = "guestbook-entry-date";
            date.dateTime = item.created_at;
            date.textContent = formattedDate(item.created_at);
            row.append(name, date);
            entries.append(row);
        }
    }

    // Load the current list of approved signatures when the page opens or a submission succeeds.
    async function loadEntries() {
        if (!apiUrl) {
            status.textContent = "The guest book is not connected in this local preview yet.";
            return;
        }
        try {
            const response = await fetch(apiUrl, { headers: { Accept: "application/json" } });
            if (!response.ok) throw new Error("Guest book could not be loaded");
            const data = await response.json();
            renderEntries(Array.isArray(data.entries) ? data.entries : []);
        } catch {
            status.textContent = "Guest book entries could not be loaded. Please try again later.";
        }
    }

    // Normalize Unicode before checking the number of letters in each field.
    function isValidName(input) {
        const value = input.value.normalize("NFC");
        input.value = value;
        const length = Array.from(value).length;
        const valid = length > 0 && length <= 14 && lettersOnly.test(value);
        input.setCustomValidity(valid ? "" : "Use 1 to 14 letters only.");
        return valid;
    }

    // Clear the previous validation message when the visitor edits either name.
    for (const input of [firstName, lastName]) {
        input.addEventListener("input", () => input.setCustomValidity(""));
    }

    // Validate both names before sending the signature to the Guest Book API.
    form.addEventListener("submit", async event => {
        event.preventDefault();
        const firstNameValid = isValidName(firstName);
        const lastNameValid = isValidName(lastName);
        if (!firstNameValid || !lastNameValid) {
            form.reportValidity();
            return;
        }
        if (!apiUrl) {
            status.textContent = "The guest book is not connected in this local preview yet.";
            return;
        }

        // Prevent duplicate submissions while the server checks the signature.
        submitButton.disabled = true;
        status.textContent = "Checking your name…";
        try {
            const response = await fetch(apiUrl, {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify({
                    first_name: firstName.value,
                    last_name: lastName.value
                })
            });
            const result = await response.json();
            // Distinguish a service failure from a signature that the moderation policy declined.
            if (!response.ok || result.status === "moderation_unavailable") {
                status.textContent = "Your signature could not be checked. Please try again later.";
            } else if (result.status === "accepted") {
                status.textContent = "Your signature has been added to the guest book.";
                form.reset();
                await loadEntries();
            } else {
                status.textContent = "This name could not be accepted.";
            }
        } catch {
            status.textContent = "Your signature could not be sent. Please try again later.";
        } finally {
            submitButton.disabled = false;
        }
    });

    loadEntries();
})();
