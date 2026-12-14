# WHATWG HTML Living Standard and W3C WCAG 2.2 Accessibility

**Caravaggio - Light, Shadow, Blood · COMP-2002 · Assessment 3**  
**Last updated · 14 December 2026**

## Implementation and checks

- **Artwork descriptions.** Each of the 33 artwork and detail images has descriptive alternative text in all eight languages. The page loads with the English `alt` from `index.html` and updates it when a visitor selects a language. Each `figure` has a `figcaption` with artwork information or an anecdote. [WHATWG · Images that are key content](https://html.spec.whatwg.org/multipage/images.html#a-key-part-of-the-content) · [WHATWG · Figure and caption](https://html.spec.whatwg.org/multipage/grouping-content.html#the-figure-element)
- **Language changes and gallery controls.** `data/whatwg-screen-reader-artwork-descriptions.json` stores descriptions and short gallery labels in eight languages. `scripts/languages.js` updates the text and `lang` of the images and native gallery buttons when a visitor selects a language. `scripts/gallery-controls.js` also copies the language of each translated chapter heading to its corresponding gallery button. [WHATWG · The lang attribute](https://html.spec.whatwg.org/multipage/dom.html#the-lang-and-xml:lang-attributes) · [WHATWG · The button element](https://html.spec.whatwg.org/multipage/form-elements.html#the-button-element)
- **Chapter navigation.** In `scripts/galleries.js`, activating a main menu link centres the chapter and moves focus to its heading. In a separate preview, manual checks confirmed that NVDA announced each chapter heading and that Tab and Shift+Tab reached the adjacent controls. [WHATWG · Focus](https://html.spec.whatwg.org/multipage/interaction.html#focus)
- **Navigation on narrow screens.** At viewport widths of 400 CSS pixels or less, vertical section arrows are visually hidden and become visible when they receive keyboard focus. The artwork controls use larger dots with no bar background and an outlined circle for the current artwork. Each dot button has a 24 × 44 CSS-pixel target at these widths. [PR #66](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/66)
- **Artwork explanations.** The detail buttons open a native `dialog` through `scripts/helpers.js`. Escape closes the dialog and returns focus to the button that opened it. [WHATWG · The dialog element](https://html.spec.whatwg.org/multipage/interactive-elements.html#the-dialog-element)

- **Multiline anecdotes.** `index.html` and `scripts/languages.js` use `br` to preserve sentence breaks in captions, including after a language change. The sentence separation was checked with NVDA in a local preview. [WHATWG · The br element](https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-br-element)

- **Complete-artwork captions.** Visible titles, dates and collection or status notes for 13 complete artworks are stored in `data/artwork-captions.json`; `scripts/languages.js` updates them and their `lang` attributes with the selected language. Automated Chrome checks on AWS verified all 104 captions in eight languages, including Saint Matthew’s lost-painting note, without horizontal caption overflow on desktop or mobile.

## Screen-reader verification

On the live AWS site, each image description, gallery button label, anecdote and explanation in Light, Shadow and Blood was verified individually through manual keyboard and screen-reader checks with NVDA 2026.3.1 and Chrome on Windows. The eight languages accounted for 264 image description checks, 264 gallery label checks, 160 anecdote checks and 160 explanation checks. In each of the 160 dialog checks, Escape returned focus to the button that opened it. Image and gallery button language tags were also checked in Chrome.

The deployed HTML and JavaScript were also checked in Chrome. Enter moved focus to each of the three chapter headings. In all eight languages, the gallery title buttons matched their headings in text and language, and each anecdote retained its line structure.

**WCAG 2.2 checks on AWS.** Verified in Chrome. The footer text reached 16.27:1 contrast, and the Blood explanation and close icons reached 3.09:1. At a 320 × 256 CSS-pixel viewport, all 36 gallery buttons became fully visible when focused with Tab. Moving between buttons did not change the selected artwork. With reduced motion enabled, section and gallery navigation moved without animation.

## Additional verified checks - 28 November 2026

| WCAG 2.2 criterion | Verified implementation and result |
| --- | --- |
| [1.4.6 Contrast (Enhanced), AAA](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html) | Blood text and explanations use `#781012` on `#d8cdbb`, giving 7.106:1 contrast. The selected language uses `#e8c787` on its dark background, giving approximately 7.46:1 in all eight languages. Both exceed 7:1 for normal text. |
| [2.5.5 Target Size (Enhanced), AAA](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html) | Gallery dot buttons have targets of at least 44 × 44 CSS pixels at the tested widths of 800, 900, 1024, 1280 and 1920 CSS pixels. At widths of 400 CSS pixels or less, the dot buttons measure 24 × 44 CSS pixels so that every item fits across the screen, meeting [2.5.8 Target Size (Minimum), AA](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html). The compact language selector has a 60 × 44 target and the larger selector an 88 × 48 target. The visible flag remains compact. Main chapter links have targets of at least 44 × 44 CSS pixels, checked in all eight languages at widths of 320, 390, 900 and 1280 CSS pixels. Section arrows have targets of at least 44 × 44 CSS pixels, checked at widths of 320, 390, 800 and 1280 CSS pixels. |

**Explanation text.** The text column is centred with a maximum width of 60ch, or 32em for Chinese and Japanese, and line height 1.5. All 160 explanations were checked on AWS at 1920 × 1080 CSS pixels. The maximum measured line length was 72 characters for the European languages and 39 for Chinese and Japanese.

**Further browser checks on AWS.** Automated Chrome checks covered all 160 explanation dialogs in eight languages: opening with Enter, moving between the close button and text with Tab and Shift+Tab, closing with Escape and restoring focus. All 36 gallery buttons were activated with Enter or Space; focus alone did not change the selected artwork. Video playback with sound, muting and pausing were verified from the keyboard. At 320 × 256 CSS pixels, all 160 dialogs retained horizontally contained, scrollable text and a reachable close button with custom text spacing. With caption and explanation font sizes doubled through CSS at 640 × 450 CSS pixels, no caption clipping or horizontal text overflow was detected in the tested content. These font-size checks were performed through CSS rather than manual browser zoom. Line height 1.5 was tested across all 160 explanations at five viewport sizes. In simulated light and dark system contrast themes, the gallery bar, dots and selected item remained distinguishable using system colours. These automated browser checks complement the manual NVDA checks described above.

## Credits

The Credits section uses semantic headings and eight stored language versions in `data/credits-translations.json`. `scripts/credits.js` updates text, link labels and reading-language attributes through the site language selector.

**Verified AAA criteria.** Text contrast is 16.27:1 on black, meeting [WCAG 2.2 1.4.6 Contrast (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html). LinkedIn and GitHub targets measure 48 x 48 CSS pixels in all eight languages, meeting [2.5.5 Target Size (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html).

**Browser checks on AWS.** Automated Chrome checks covered all eight languages at widths of 320, 390, 1280 and 1920 CSS pixels. Measured lines contained at most 70 characters for European languages and 34 for Chinese and Japanese. Line height is 1.6. Text doubled through CSS and custom text spacing caused no horizontal overflow in the tested configurations. Social links remained keyboard accessible, section arrows moved focus to the destination heading, and the footer remained reachable.

## Introductory video and footer

The introductory video has a text description in all eight languages. It names the seven paintings in playback order and describes visible details, changes in lighting and the final close-up of Judith. The video references this text through `aria-describedby`. When sound is enabled during playback, the screen-reader status presents the description before the music credit in the selected language.

**Verified AAA criteria.** The Play/Pause and sound controls measure 48 x 48 CSS pixels, meeting [2.5.5 Target Size (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html). Both operate with Enter and Space, satisfying [2.1.3 Keyboard (No Exception)](https://www.w3.org/WAI/WCAG22/Understanding/keyboard-no-exception.html) for these controls. Footer text contrast is 16.27:1, meeting [1.4.6 Contrast (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html).

**Verification on AWS.** Automated Chrome checks in all eight languages confirmed the description in the accessibility tree, description-before-credit ordering, reading-language attributes, keyboard playback and sound controls, target sizes and the footer course information.

## Medusa hint and explanation scrolling

**Medusa interaction hint.** A decorative blue hand appears beside the first visible Medusa button after each page load. Its repeating gesture is synchronised with the emblem glow and stops when a Medusa button is activated. The hand is hidden from assistive technology and does not intercept pointer input. Reduced-motion preferences disable both animations. [WCAG 2.2 2.3.3 Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)

**Explanation scrolling.** Long explanations scroll inside the bordered panel while the crop and close control remain outside the scrolling text. Automated Chrome checks on AWS covered all 20 English explanations at 1440 x 900, 1000 x 820 and 390 x 844 CSS pixels. Across these 60 checks, scrolling the text did not move the crop, the panel stayed within the viewport and no outer dialog overflow was detected.

## Accessibility reading screen

The technical document is available in eight languages in a dedicated screen to the left of Credits. Native buttons provide reversible horizontal navigation and move keyboard focus to the destination heading. The reading language follows the site selection; the document has structured headings and a keyboard-focusable vertical reading area. Reduced-motion preferences disable the navigation animation.

**Verified presentation on AWS.** Text contrast is 16.27:1 and link contrast is 12.95:1 against black, exceeding the 7:1 threshold in [WCAG 2.2 1.4.6 Contrast (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-enhanced.html). At 1440 x 900, 2167 x 1059 and 390 x 844 CSS pixels, measured English lines contained at most 75 characters and no page-level horizontal overflow was detected. Non-list paragraphs use a 0.5-inch first-line indent; lists retain their existing alignment. The side control measured 44 x 76 CSS pixels on the narrow viewport, meeting [2.5.5 Target Size (Enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html). Enter activated navigation and focus moved to the destination heading.

The eight document versions are stored in `data/whatwg-accessibility-translations.json`. `scripts/accessibility.js` updates the complete text, heading and reading-language attribute when the site language changes. Standard references and code identifiers are preserved in every language. The criteria table uses translated labels and a wider first column; on narrow screens each criterion appears above its result, with explicit table, row and cell roles retained.

Automated Chrome checks on AWS covered all eight languages at 1440 x 900, 2167 x 1059 and 390 x 844 CSS pixels. The 24 language-and-viewport combinations retained all 17 reference links without horizontal page or text overflow. Separate checks confirmed table layout in all 24 combinations, and keyboard navigation returned focus to the correct headings in all eight languages. These were automated browser checks.

## Accessibility settings and media loading

**Settings panel.** An accessibility icon beside the language selector opens a native modal `dialog` through `showModal()`. Escape, the back arrow and a click on the backdrop close it, and focus returns to the opening button. The choices are native radio buttons and check boxes grouped in `fieldset` elements with a `legend`, and each choice has a target at least 44 CSS pixels high. A reset button restores the defaults and confirms it through a `role="status"` region. Choices are stored in `localStorage` and the panel follows the site language through `data/accessibility-settings-translations.json`. [WHATWG · The dialog element](https://html.spec.whatwg.org/multipage/interactive-elements.html#the-dialog-element) · [WHATWG · The fieldset element](https://html.spec.whatwg.org/multipage/form-elements.html#the-fieldset-element) · [PR #131](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/131)

**Text size and contrast.** Large and extra large scale the reading text to 125% and 150% through the `--text-scale` custom property, in addition to browser zoom ([WCAG 2.2 1.4.4 Resize Text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html)). High contrast uses pure black and white backgrounds, removes the preface texture and the animated title texture, and turns the grey arrows white. Windows contrast themes continue to use system colours.

**Gallery navigation.** Visitors can hide the gallery dot bars and section arrows. Hidden controls also leave the keyboard order. Galleries remain operable by dragging, swiping and the arrow keys, which was checked with the controls hidden ([WCAG 2.2 2.1.1 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html)).

**Media loading.** Gallery images and the Guest Book cover use `loading="lazy"`, so no artwork image is requested at first load ([PR #132](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/132)). A light version of the introductory video (1280 x 720, 12.6 MB) can be selected in the panel and is used automatically when the browser reports a data saving mode; playback continues from the same moment when the version changes ([PR #133](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/133)). [WHATWG · Lazy loading attributes](https://html.spec.whatwg.org/multipage/urls-and-fetching.html#lazy-loading-attributes)

## Visual examples

**Gallery navigation with a Windows contrast theme enabled.** The gallery bar, position markers and selected item remain distinguishable using system colours.

![Gallery navigation with a Windows contrast theme enabled](../assets/screenshots/high-contrast-gallery-navigation.png)

**Scrollable explanation on a narrow screen.** Judith's explanation in German at a 390 CSS-pixel viewport width, with the gold scrollbar and close control visible.

<img src="../assets/screenshots/responsive-explanation-dialog.png" alt="German explanation for the Judith detail, with a gold scrollbar and a visible close button" width="300" />

**Website screenshot with the NVDA Speech Viewer transcript used to verify screen-reader audio output.**

![Medusa detail and NVDA Speech Viewer transcript](../assets/screenshots/nvda-speech-viewer-medusa.png)
