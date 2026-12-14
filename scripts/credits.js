// Load the Credits translations before updating the selected page language.
let creditsRequest;
const credits = document.getElementById("credits");
// Translate only the top-level paragraphs. Nested credits keep their declared language.
const paragraphs = Array.from(credits.querySelectorAll(".credits-content > p"));
const creditLinks = {
    "{track}": "https://www.scottbuckley.com.au/library/a-kind-of-hope/",
    "{license}": "https://creativecommons.org/licenses/by/4.0/",
    "{repository}": "https://github.com/alessandrob1-star/caravaggio-light-shadow-blood"
};

// Return the Credits translation for one language, loading the shared archive only once.
export async function getCreditsTranslation(language) {
    if (!creditsRequest) {
        // Share the archive fetch across language changes and retry after a load failure.
        creditsRequest = fetch("data/credits-translations.json?v=20261206-intro")
            .then(function (response) {
                if (!response.ok) throw new Error("The Credits translations could not be loaded.");
                return response.json();
            }).catch(function (error) {
                creditsRequest = undefined;
                throw error;
            });
    }
    const archive = await creditsRequest;
    const entry = archive[language];
    // Validate the selected entry against the page before replacing any content.
    const labels = ["title", "mediaHeading", "repositoryLink", "socialProfiles", "linkedIn", "github"];
    if (!entry || !labels.every(function (key) {
        return typeof entry[key] === "string" && entry[key].trim();
    }) || !Array.isArray(entry.paragraphs) || entry.paragraphs.length !== paragraphs.length ||
        !entry.paragraphs.every(function (text) {
            return typeof text === "string" && text.trim();
        }) || entry.paragraphs.filter(function (text) {
            return text.includes("{repository}");
        }).length !== 1 || !["{track}", "{license}"].every(function (token) {
            return entry.paragraphs[7].split(token).length === 2;
        })) {
        throw new Error("The Credits translation is missing or incomplete.");
    }
    return entry;
}

// Build translated content with text nodes and fixed link destinations.
function renderParagraph(text, index, entry) {
    const fragment = document.createDocumentFragment();
    // Only the music paragraph accepts the track and licence link placeholders.
    const tokens = index === 7 ? ["{track}", "{license}"] : ["{repository}"];
    let remaining = text;
    while (remaining) {
        // Insert the next link in the order chosen by the translation.
        let found = null;
        let position = remaining.length;
        tokens.forEach(function (token) {
            const next = remaining.indexOf(token);
            if (next !== -1 && next < position) {
                position = next;
                found = token;
            }
        });
        fragment.append(document.createTextNode(remaining.slice(0, position)));
        if (found === null) break;
        const link = document.createElement("a");
        link.href = creditLinks[found];
        if (found === "{track}") {
            // Give the English track title its own reading language.
            const title = document.createElement("em");
            title.textContent = "A Kind Of Hope";
            title.lang = "en";
            link.append(title);
        } else {
            link.textContent = found === "{license}" ? "CC BY 4.0" : entry.repositoryLink;
        }
        fragment.append(link);
        remaining = remaining.slice(position + found.length);
    }
    return fragment;
}

// Replace the Credits text, headings and link labels with the given translation.
export function applyCreditsTranslation(entry, languageTag) {
    paragraphs.forEach(function (paragraph, index) {
        paragraph.replaceChildren(renderParagraph(entry.paragraphs[index], index, entry));
    });
    // Update the reading language and accessible names together with the visible text.
    credits.lang = languageTag;
    document.getElementById("credits-title").textContent = entry.title;
    document.getElementById("credits-title").lang = languageTag;
    credits.querySelector("h3").textContent = entry.mediaHeading;
    const social = credits.querySelector(".credits-social");
    social.setAttribute("aria-label", entry.socialProfiles);
    social.querySelector('a[href*="linkedin.com"]').setAttribute("aria-label", entry.linkedIn);
    social.querySelector('a[href*="github.com"]').setAttribute("aria-label", entry.github);
}
