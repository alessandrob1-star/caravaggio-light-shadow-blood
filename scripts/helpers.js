// Import the function that reads the multilingual content archive.
import { getText } from "./texts.js";
import { getSelectedLanguage } from "./languages.js?v=20261207-video-description";
import { getControlLabels } from "./whatwg-screen-reader-controls.js?v=20261207-video-description";

// Share one dialog between the detail buttons in all three galleries.
const helperButtons = document.querySelectorAll(".chapter .helper-button");
const helperDialog = document.getElementById("artwork-helper");
const helperPanel = helperDialog.querySelector(".helper-panel");
const helperClose = helperDialog.querySelector(".helper-close");
const helperCrop = document.getElementById("helper-crop");
const helperText = document.getElementById("helper-text");
let activeButton = null;

// Create paragraphs as plain text, preserving wording and deliberate line breaks.
function showExplanation(paragraphs) {
    helperText.replaceChildren();

    paragraphs.forEach(function (text) {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        helperText.append(paragraph);
    });
}

// Copy the selected image and reuse the crop settings from its gallery class.
function showCrop(button) {
    const figure = button.closest("figure");
    const chapter = figure.closest(".chapter");
    const sourceImage = figure.querySelector(".artwork-image img");
    // Use the helper identifier to match the selected crop to its explanation and CSS class.
    const cropId = button.dataset.helper;

    helperCrop.className = "artwork-image helper-crop " + chapter.id + "-artwork--" + cropId;
    helperCrop.replaceChildren(sourceImage.cloneNode(true));
    helperDialog.dataset.section = chapter.id;
    // Keep the dialog title short when the image has a detailed description.
    const detailName = figure.dataset.galleryLabel || sourceImage.alt;
    helperDialog.setAttribute("aria-label", detailName + " - " + getControlLabels().additionalInformation);
}

// Open each detail with its explanation in the selected language.
helperButtons.forEach(function (button) {
    button.addEventListener("click", async function () {
        activeButton = button;
        showCrop(button);
        // Use the selected language for loading feedback and explanations.
        helperText.lang = helperDialog.lang;
        showExplanation([getControlLabels().loading]);
        helperText.setAttribute("aria-busy", "true");

        // Use the native modal to move focus inside and keep the background out of the interaction.
        helperDialog.showModal();
        document.body.classList.add("helper-open");
        button.setAttribute("aria-expanded", "true");

        try {
            const language = getSelectedLanguage();
            const paragraphs = await getText("helpers", button.dataset.helper, language);

            // Ignore an earlier request if another detail has since been opened.
            if (helperDialog.open && activeButton === button) {
                showExplanation(paragraphs);
                helperText.lang = language === "zh" ? "zh-Hans" : language;
            }
        } catch (error) {
            // Report a loading failure instead of displaying an empty explanation.
            if (helperDialog.open && activeButton === button) {
                showExplanation([
                    getControlLabels().explanationError
                ]);
            }
        // Only clear the busy state for the detail that initiated this request.
        } finally {
            if (activeButton === button) {
                helperText.setAttribute("aria-busy", "false");
            }
        }
    });
});

// Close the explanation when its back arrow is selected.
helperClose.addEventListener("click", function () {
    helperDialog.close();
});

// Close with one click outside the gold explanation panel.
helperDialog.addEventListener("click", function (event) {
    if (!helperPanel.contains(event.target)) {
        helperDialog.close();
    }
});

// Restore scrolling and return focus to the button that opened the explanation.
// The native dialog also supports closing with the Escape key.
helperDialog.addEventListener("close", function () {
    document.body.classList.remove("helper-open");

    if (activeButton) {
        activeButton.setAttribute("aria-expanded", "false");
        activeButton.focus({ preventScroll: true });
        activeButton = null;
    }
});
