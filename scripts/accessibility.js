// Keep the accessibility reading screen in sync with the site's selected language.
import { getSelectedLanguage } from "./languages.js?v=20261207-video-description";

const content = document.querySelector(".accessibility-content");
const panel = document.getElementById("accessibility");
const readingArea = panel.querySelector(".information-panel-scroll");
const heading = document.getElementById("accessibility-title");
const languages = ["en", "it", "fr", "de", "nl", "pl", "zh", "ja"];
// Share one archive request and identify the newest language change.
let archiveRequest;
let updateNumber = 0;

// Keep translated document markup limited to semantic text and reference links.
function renderDocument(markup) {
    const parsed = new DOMParser().parseFromString(markup, "text/html");
    const allowed = new Set(["H3", "H4", "P", "STRONG", "EM", "CODE", "BR", "UL", "LI", "TABLE", "THEAD", "TBODY", "TR", "TH", "TD", "A", "SPAN"]);
    // Keep reading-language attributes, HTTPS links and the classes used by the criteria table.
    for (const element of parsed.body.querySelectorAll("*")) {
        if (!allowed.has(element.tagName)) throw new Error("Unsupported document element.");
        for (const attribute of Array.from(element.attributes)) {
            const criterionClass = element.tagName === "SPAN" && attribute.name === "class" &&
                ["criterion-number", "criterion-name", "criterion-level"].includes(attribute.value);
            if (!(element.tagName === "A" && attribute.name === "href") && attribute.name !== "lang" && !criterionClass) {
                element.removeAttribute(attribute.name);
            }
        }
        if (element.tagName === "A" && !element.href.startsWith("https://")) {
            throw new Error("Unsupported reference link.");
        }
    }
    // Preserve table semantics when narrow-screen styles change the visual layout.
    for (const table of parsed.body.querySelectorAll("table")) {
        table.setAttribute("role", "table");
        table.querySelectorAll("thead, tbody").forEach((group) => group.setAttribute("role", "rowgroup"));
        table.querySelectorAll("tr").forEach((row) => row.setAttribute("role", "row"));
        table.querySelectorAll("th").forEach((cell) => {
            cell.setAttribute("role", "columnheader");
            cell.setAttribute("scope", "col");
        });
        table.querySelectorAll("td").forEach((cell) => cell.setAttribute("role", "cell"));
    }
    return Array.from(parsed.body.childNodes);
}

// Load the document in the selected language, validate it and replace the panel content.
async function updateDocumentLanguage() {
    const currentUpdate = ++updateNumber;
    const language = getSelectedLanguage();
    content.setAttribute("aria-busy", "true");
    try {
        if (!archiveRequest) {
            // Validate every language before caching the archive. Clear failures to allow retry.
            archiveRequest = fetch("data/whatwg-accessibility-translations.json?v=20261214-settings")
                .then((response) => {
                    if (!response.ok) throw new Error("The document translations could not be loaded.");
                    return response.json();
                }).then((archive) => {
                    if (!languages.every((key) => archive[key] &&
                        ["title", "readingLabel", "content"].every((field) =>
                            typeof archive[key][field] === "string" && archive[key][field].trim()))) {
                        throw new Error("The document translations are incomplete.");
                    }
                    return archive;
                }).catch((error) => { archiveRequest = undefined; throw error; });
        }
        const archive = await archiveRequest;
        // A slower, older update must not overwrite the latest language selection.
        if (currentUpdate !== updateNumber) return;
        const entry = archive[language];
        const nodes = renderDocument(entry.content);
        // Reuse the heading that labels the panel and start the translated document at the top.
        heading.textContent = entry.title;
        panel.lang = language === "zh" ? "zh-Hans" : language;
        readingArea.setAttribute("aria-label", entry.readingLabel);
        content.replaceChildren(heading, ...nodes);
        readingArea.scrollTop = 0;
    } catch (error) {
        if (currentUpdate !== updateNumber) return;
        // Keep the readable document in place and announce a retryable loading error.
        const message = document.createElement("p");
        message.lang = "en";
        message.setAttribute("role", "alert");
        message.textContent = "The accessibility document translation could not be loaded. Please try selecting the language again.";
        content.querySelector('[role="alert"]')?.remove();
        content.prepend(message);
        console.error(error);
    } finally {
        // Only the active update can clear the screen reader's busy state.
        if (currentUpdate === updateNumber) content.setAttribute("aria-busy", "false");
    }
}

// Render the initial selection and refresh it on subsequent language changes.
document.addEventListener("sitecontrolslanguagechange", updateDocumentLanguage);
updateDocumentLanguage();
