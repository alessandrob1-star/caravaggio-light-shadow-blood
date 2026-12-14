// Read the stored translations from the shared content archive.
import { getText, getSectionTitles } from "./texts.js";
import { getCreditsTranslation, applyCreditsTranslation } from "./credits.js?v=20261206-intro";
import { getControlLabels, setControlLanguage } from "./whatwg-screen-reader-controls.js?v=20261207-video-description";

// Select the language controls and the artwork detail buttons.
const selector = document.querySelector(".language-selector");
const toggle = document.getElementById("language-toggle");
const options = document.getElementById("language-options");
const flag = document.getElementById("selected-language-flag");
const status = document.getElementById("language-status");
const languageButtons = options.querySelectorAll("[data-language]");
const detailButtons = document.querySelectorAll(".chapter .helper-button");

// Start in English until a stored choice is restored, and prevent overlapping updates.
let selectedLanguage = "en";
let isUpdating = false;
// Remember the chosen language between visits.
const languageStorageKey = "caravaggio-language";

// Allow the helper controls to read the current language.
export function getSelectedLanguage() {
    return selectedLanguage;
}

// Keep translated controls and their reading languages aligned.
function updateControlLabels() {
    const labels = getControlLabels();
    const languageTag = selectedLanguage === "zh" ? "zh-Hans" : selectedLanguage;
    const choice = options.querySelector('[data-language="' + selectedLanguage + '"]');
    toggle.lang = languageTag;
    toggle.setAttribute("aria-label", labels.chooseLanguage + " " +
        labels.currentLanguage + " - " + choice.textContent.trim() + ".");
    options.setAttribute("aria-label", labels.availableLanguages);
    options.lang = languageTag;
    status.lang = languageTag;
    document.querySelector(".chapter-navigation").setAttribute("aria-label", labels.mainNavigation);
    document.querySelector(".chapter-navigation").lang = languageTag;

    detailButtons.forEach(function (button) {
        const figure = button.closest("figure");
        button.lang = languageTag;
        button.setAttribute("aria-label", labels.readExplanation + " - " + figure.dataset.galleryLabel);
    });

    document.querySelectorAll(".chapter").forEach(function (chapter) {
        const scroller = chapter.querySelector(".chapter-scroll");
        scroller.lang = languageTag;
        scroller.setAttribute("aria-label", labels.gallery + " - " +
            chapter.querySelector(".chapter-title").textContent);
    });

    const dialog = document.getElementById("artwork-helper");
    dialog.lang = languageTag;
    dialog.setAttribute("aria-label", labels.additionalInformation);
    dialog.querySelector(".helper-close").setAttribute("aria-label", labels.closeExplanation);
    document.getElementById("helper-text").setAttribute("aria-label", labels.explanationText);
    document.dispatchEvent(new Event("sitecontrolslanguagechange"));
}

updateControlLabels();

// Close the list and optionally return keyboard focus to its opening button.
function closeLanguageMenu(returnFocus) {
    options.hidden = true;
    toggle.setAttribute("aria-expanded", "false");

    if (returnFocus) {
        toggle.focus({ preventScroll: true });
    }
}

// Register one menu controller even if the module is imported through multiple URLs.
if (!window.languageMenuControllerRegistered) {
window.languageMenuControllerRegistered = true;

// Open the list with focus on the currently selected language.
toggle.addEventListener("click", function () {
    if (!options.hidden) {
        closeLanguageMenu(true);
        return;
    }

    options.hidden = false;
    toggle.setAttribute("aria-expanded", "true");
    options.querySelector('[aria-pressed="true"]').focus();
});

// Read and validate all artwork descriptions before changing the page language.
async function getArtworkUpdates(language) {
    const response = await fetch("data/whatwg-screen-reader-artwork-descriptions.json");
    if (!response.ok) {
        throw new Error("The artwork descriptions could not be loaded.");
    }
    const archive = await response.json();

    return Array.from(document.querySelectorAll(".gallery-artwork[id]"), function (figure) {
        const chapter = figure.closest(".chapter");
        const entry = archive[chapter.id]?.[figure.id]?.[language];
        if (!entry?.alt?.trim() || !entry?.label?.trim()) {
            throw new Error("The artwork translation is incomplete.");
        }
        return {
            figure,
            image: figure.querySelector(".artwork-image img"),
            button: chapter.querySelector('.gallery-dot[aria-controls="' + figure.id + '"]'),
            entry
        };
    });
}

// Validate the visible title, date and collection text for every complete artwork.
let artworkCaptionsRequest;
async function getArtworkCaptionUpdates(language) {
    if (!artworkCaptionsRequest) {
        artworkCaptionsRequest = fetch("data/artwork-captions.json?v=20261128-1")
            .then(function (response) {
                if (!response.ok) throw new Error("The artwork captions could not be loaded.");
                return response.json();
            }).catch(function (error) {
                artworkCaptionsRequest = undefined;
                throw error;
            });
    }
    const archive = await artworkCaptionsRequest;
    return Array.from(document.querySelectorAll(".artwork-caption"), function (caption) {
        const id = caption.closest("figure").id;
        const lines = archive[id]?.[language];
        const spans = Array.from(caption.querySelectorAll(":scope > span"));
        if (!Array.isArray(lines) || lines.length !== spans.length ||
            !lines.every(function (line) { return typeof line === "string" && line.trim(); })) {
            throw new Error("The artwork caption translation is incomplete.");
        }
        return { caption, spans, lines };
    });
}

// Load and validate the preface in the requested language before changing the page.
let prefaceTranslationsRequest;
async function getPrefaceTranslation(language) {
    if (!prefaceTranslationsRequest) {
        prefaceTranslationsRequest = fetch("data/preface-translations.json?v=20261203-preface-translations")
            .then(function (response) {
                if (!response.ok) throw new Error("The preface translations could not be loaded.");
                return response.json();
            }).catch(function (error) {
                prefaceTranslationsRequest = undefined;
                throw error;
            });
    }

    const archive = await prefaceTranslationsRequest;
    const translation = archive[language];
    if (!translation || typeof translation.title !== "string" ||
        !translation.title.trim() || !Array.isArray(translation.paragraphs) ||
        translation.paragraphs.length !== 3 ||
        !translation.paragraphs.every(function (paragraph) {
            return typeof paragraph === "string" && paragraph.trim();
        })) {
        throw new Error("The requested preface translation is incomplete.");
    }

    return translation;
}

// Load every anecdote before changing the displayed language.
async function selectLanguage(button, returnFocus) {
    if (isUpdating) {
        return;
    }

    // Keep a single language update in flight so asynchronously loaded content cannot mix languages.
    isUpdating = true;
    selector.setAttribute("aria-busy", "true");
    status.textContent = "";

    const language = button.dataset.language;
    const languageTag = button.lang;

    try {
        // Load all section titles before updating the page.
        const [sectionTitles, artworks, creditsTranslation, artworkCaptions, prefaceTranslation] = await Promise.all([
            getSectionTitles(language),
            getArtworkUpdates(language),
            getCreditsTranslation(language),
            getArtworkCaptionUpdates(language),
            getPrefaceTranslation(language)
        ]);
        // Resolve every anecdote before applying the new language to the page.
        const updates = await Promise.all(
            Array.from(detailButtons).map(async function (detailButton) {
                return {
                    caption: detailButton.closest("figcaption"),
                    lines: await getText(
                        "anecdotes",
                        detailButton.dataset.helper,
                        language
                    )
                };
            })
        );

        // Set the reading language on each translated image and gallery button.
        artworks.forEach(function ({ figure, image, button, entry }) {
            figure.dataset.galleryLabel = entry.label;
            image.lang = languageTag;
            image.alt = entry.alt;
            if (button) {
                button.lang = languageTag;
                button.setAttribute("aria-label", entry.label);
            }
        });

        // Reuse the caption elements so the existing title and metadata layout stays in place.
        artworkCaptions.forEach(function ({ caption, spans, lines }) {
            caption.lang = languageTag;
            spans.forEach(function (span, index) {
                span.textContent = index === 0 ? lines[index].toLocaleUpperCase(language) : lines[index];
            });
        });

        // Replace only the anecdote lines, preserving each helper button.
        updates.forEach(function (update) {
            update.caption.querySelectorAll(":scope > span").forEach(
                function (span) {
                    span.remove();
                }
            );

            // Preserve the line breaks in the translated caption.
            const span = document.createElement("span");
            span.lang = languageTag;
            update.lines.forEach(function (text, index) {
                if (index > 0) {
                    span.append(document.createElement("br"));
                }
                span.append(text);
            });
            update.caption.append(span);
        });

        // Update each section heading and its navigation label.
        ["light", "shadow", "blood"].forEach(function (id) {
            const heading = document.getElementById(id + "-title");
            const link = document.querySelector(
                '.chapter-navigation a[href="#' + id + '"]'
            );

            heading.textContent = sectionTitles[id];
            heading.lang = languageTag;

            link.textContent = sectionTitles[id];
            link.lang = languageTag;
        });

        applyCreditsTranslation(creditsTranslation, languageTag);

        // Replace the preface and mark its language for assistive technology.
        const preface = document.querySelector(".preface-content");
        const prefaceParagraphs = preface.querySelectorAll(":scope > p");
        preface.lang = languageTag;
        document.getElementById("preface-title").textContent = prefaceTranslation.title;
        prefaceParagraphs.forEach(function (paragraph, index) {
            paragraph.textContent = prefaceTranslation.paragraphs[index];
        });

        // Update the shared language state, selected flag and button states.
        selectedLanguage = language;
        setControlLanguage(language);
        flag.src = button.querySelector("img").getAttribute("src");

        languageButtons.forEach(function (choice) {
            choice.setAttribute(
                "aria-pressed",
                String(choice === button)
            );
        });

        // Notify the playback, dialog and navigation scripts after the shared language state is ready.
        updateControlLabels();

        // Keep the choice for the next visit when the browser allows storage.
        try {
            localStorage.setItem(languageStorageKey, language);
        } catch (error) {
            // Continue without remembering the choice.
        }

        closeLanguageMenu(returnFocus);
    } catch (error) {
        // Keep the current language if the requested content cannot be loaded.
        status.textContent =
            getControlLabels().languageError;

        closeLanguageMenu(returnFocus);
    } finally {
        isUpdating = false;
        selector.setAttribute("aria-busy", "false");
    }
}

// Apply the language of the chosen flag.
languageButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        selectLanguage(button, true);
    });
});

// Restore the language chosen on a previous visit without moving keyboard focus.
let storedLanguage = null;
try {
    storedLanguage = localStorage.getItem(languageStorageKey);
} catch (error) {
    storedLanguage = null;
}
const storedButton = Array.from(languageButtons).find(function (choice) {
    return choice.dataset.language === storedLanguage;
});
if (storedButton && storedLanguage !== "en") {
    selectLanguage(storedButton, false);
}

// Close the language list when clicking elsewhere on the page.
document.addEventListener("click", function (event) {
    if (!selector.contains(event.target)) {
        closeLanguageMenu(false);
    }
});

// Support closing the list with Escape and restore keyboard focus.
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !options.hidden) {
        event.preventDefault();
        closeLanguageMenu(true);
    }
});
}
