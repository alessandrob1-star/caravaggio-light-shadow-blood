// Let visitors adjust text size, contrast, gallery navigation and video weight, and remember their choices.
import { getSelectedLanguage } from "./languages.js?v=20261207-video-description";

const root = document.documentElement;
const toggle = document.getElementById("settings-toggle");
const dialog = document.getElementById("accessibility-settings");
const form = dialog.querySelector(".settings-form");
const closeButton = dialog.querySelector(".settings-close");
const resetButton = dialog.querySelector(".settings-reset");
const status = document.getElementById("settings-status");
// Read both video addresses from the page, so the deployed copy can keep its own URLs.
const introVideo = document.getElementById("intro-video");
const videoSource = introVideo.querySelector("source");
const videoSources = {
    standard: videoSource.getAttribute("src"),
    light: videoSource.dataset.lightSrc
};
const storageKey = "caravaggio-accessibility-settings";
const languages = ["en", "it", "fr", "de", "nl", "pl", "zh", "ja"];
const translationKeys = ["title", "intro", "close", "textSize", "textStandard", "textLarge",
    "textExtraLarge", "contrast", "contrastStandard", "contrastHigh", "navigation",
    "showNavigation", "navigationHint", "video", "lightVideo", "reset", "resetDone"];

// List the accepted value of each setting, with the default first.
const choices = {
    textSize: ["standard", "large", "extra-large"],
    contrast: ["standard", "high"],
    navigation: ["shown", "hidden"],
    video: ["standard", "light"]
};
// Share one translation request and keep the labels of the current language.
let translationsRequest;
let labels;

// Return the defaults, replaced by any valid value stored on a previous visit.
// Start with the light video when the browser reports a data saving mode and no choice is stored.
function readStoredSettings() {
    const settings = {};
    let stored = {};
    try {
        stored = JSON.parse(localStorage.getItem(storageKey)) || {};
    } catch (error) {
        stored = {};
    }
    Object.keys(choices).forEach(function (name) {
        settings[name] = choices[name].includes(stored[name]) ? stored[name] : choices[name][0];
    });
    if (!choices.video.includes(stored.video) && navigator.connection?.saveData) {
        settings.video = "light";
    }
    return settings;
}

// Expose the settings to the style sheets and keep the form controls in step.
function applySettings(settings) {
    root.dataset.textSize = settings.textSize;
    root.dataset.contrast = settings.contrast;
    root.dataset.navigation = settings.navigation;
    form.elements.textSize.value = settings.textSize;
    form.elements.contrast.value = settings.contrast;
    form.elements.navigation.checked = settings.navigation === "shown";
    root.dataset.video = settings.video;
    form.elements.video.checked = settings.video === "light";
    useVideoVersion(settings.video);
}

// Swap the introductory video file while keeping its position and its playing or paused state.
function useVideoVersion(version) {
    const address = videoSources[version];
    if (!address || videoSource.getAttribute("src") === address) return;
    const position = introVideo.currentTime;
    const wasPlaying = !introVideo.paused && !introVideo.ended;
    videoSource.setAttribute("src", address);
    // Reload the element so the browser reads the new source.
    introVideo.load();
    // Return to the same moment once the new file reports its duration.
    introVideo.addEventListener("loadedmetadata", function () {
        introVideo.currentTime = Math.min(position, introVideo.duration || position);
        if (wasPlaying) {
            // Blocked playback leaves the Play button available, as on the first load.
            introVideo.play().catch(function () {});
        }
    }, { once: true });
}

// Keep the choices for the next visit when the browser allows storage.
function saveSettings(settings) {
    try {
        localStorage.setItem(storageKey, JSON.stringify(settings));
    } catch (error) {
        // Continue with the settings applied to the current visit only.
    }
}

// Read the current choices from the form controls.
function readFormSettings() {
    return {
        textSize: form.elements.textSize.value,
        contrast: form.elements.contrast.value,
        navigation: form.elements.navigation.checked ? "shown" : "hidden",
        video: form.elements.video.checked ? "light" : "standard"
    };
}

// Restore the choices of a previous visit as soon as the module runs.
applySettings(readStoredSettings());

// Apply each change immediately, so the effect is visible behind the dialog.
form.addEventListener("change", function () {
    const settings = readFormSettings();
    applySettings(settings);
    saveSettings(settings);
    status.textContent = "";
});

// The form has no submit button: ignore implicit submission.
form.addEventListener("submit", function (event) {
    event.preventDefault();
});

// Restore every option to its default value and save the result.
resetButton.addEventListener("click", function () {
    const settings = {};
    Object.keys(choices).forEach(function (name) {
        settings[name] = choices[name][0];
    });
    applySettings(settings);
    saveSettings(settings);
    // Confirm the reset to screen reader users through the status region.
    status.textContent = labels ? labels.resetDone : "Default settings restored.";
});

// Open the native modal dialog and keep the page behind it still.
toggle.addEventListener("click", function () {
    status.textContent = "";
    dialog.showModal();
    document.body.classList.add("settings-open");
});

// Close the dialog with the back arrow.
closeButton.addEventListener("click", function () {
    dialog.close();
});

// Close when the backdrop outside the panel is clicked.
dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
});

// Escape, the close button and the backdrop all return focus to the opening button.
dialog.addEventListener("close", function () {
    document.body.classList.remove("settings-open");
    toggle.focus({ preventScroll: true });
});

// Load and validate every language before translating the dialog.
function getTranslations() {
    if (!translationsRequest) {
        translationsRequest = fetch("data/accessibility-settings-translations.json?v=20261214-light-video")
            .then(function (response) {
                if (!response.ok) throw new Error("The settings translations could not be loaded.");
                return response.json();
            }).then(function (archive) {
                const complete = languages.every(function (language) {
                    return archive[language] && translationKeys.every(function (key) {
                        return typeof archive[language][key] === "string" && archive[language][key].trim();
                    });
                });
                if (!complete) throw new Error("The settings translations are incomplete.");
                return archive;
            }).catch(function (error) {
                translationsRequest = undefined;
                throw error;
            });
    }
    return translationsRequest;
}

// Translate the button, the dialog and its controls into the site language.
async function updateLanguage() {
    const language = getSelectedLanguage();
    try {
        const archive = await getTranslations();
        // A later language change may have finished first.
        if (language !== getSelectedLanguage()) return;
        labels = archive[language];
        const languageTag = language === "zh" ? "zh-Hans" : language;
        dialog.lang = languageTag;
        toggle.lang = languageTag;
        toggle.setAttribute("aria-label", labels.title);
        closeButton.setAttribute("aria-label", labels.close);
        dialog.querySelectorAll("[data-settings-text]").forEach(function (element) {
            element.textContent = labels[element.dataset.settingsText];
        });
    } catch (error) {
        // Keep the English labels already in the page.
        console.error(error);
    }
}

// Translate on load and after every language change.
document.addEventListener("sitecontrolslanguagechange", updateLanguage);
updateLanguage();
