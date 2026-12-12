<div align="center">

# CARAVAGGIO
### LIGHT · SHADOW · BLOOD

**An immersive journey through Caravaggio’s paintings, life and contradictions.**

[**Open the website**](https://dgn3qdx78alyc.cloudfront.net/) · [**Open the Assessment 1 Figma prototype**](https://www.figma.com/proto/gVNoq7JkoidWp73WNVsCdA/CARAVAGGIO-%E2%80%94-LIGHT---SHADOW---BLOOD-project?node-id=2251-2&p=f&t=mBbglGlgnijfBiDA-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2251%3A2) · [Design & interaction notes](docs/prototype-notes.md) · [Project roadmap](docs/work-plan-2026-2027.md)

**Assessment 3 in progress · COMP-2002 Web Development · OPIT**

**A non-commercial university project, created for the COMP-2002 Web Development course at Open Institute of Technology (OPIT), as a tribute to the art of Caravaggio.**

</div>

![Website opening screen with Caravaggio's Basket of Fruit in the introductory montage and the playback, sound and volume controls below](assets/screenshots/website-opening-basket-of-fruit.png)

## The experience

A painting first. A detail next. A story when you choose to look closer.

This project explores Caravaggio through three visual chapters: **LIGHT**, **SHADOW** and **BLOOD**. Full paintings establish context; selected details and short anecdotes invite visitors to pause, interpret and discover the person behind the work. Gold Medusa buttons reveal longer explanations without crowding the gallery.

The experience uses contrasting backgrounds, expressive typography and generous space around the artwork. Visitors move horizontally within each chapter and vertically between chapters. Below Blood, Credits opens between the Accessibility document on the left and the live [Guest Book](#guest-book) on the right, where visitors can sign the exhibition register.

## Explore the website

1. Open the [website](https://dgn3qdx78alyc.cloudfront.net/) in a browser.
2. Choose a language using the selector on the opening screen.
3. Scroll vertically between chapters and horizontally to explore their paintings and details.
4. Select a gold helper button to focus on an image and its explanation.
5. Scroll longer explanations inside the gold-bordered panel while the artwork detail remains stationary. Close with **×**, Escape or a click outside the panel.
6. Below Blood, read the Credits or move left to the Accessibility document. Both follow the selected language.
7. Move right from Credits to open the Guest Book, read approved signatures or add a name.

**Current stage - Assessment 3 (v3.x), in progress and due 5 January 2027.** The exhibition and its Guest Book are live on AWS. This repository contains the website source, content, Python Policy Agent and technical documentation, alongside the Assessment 1 Figma prototype and submitted report.

## Assessment 1 prototype structure

![Figma canvas overview: opening screen above the three extended chapter tracks](assets/screenshots/prototype-canvas-structure.png)

The prototype uses **one vertically scrolling main frame** to connect the opening screen and the three chapters. Each chapter has a **horizontal scrolling viewport** containing one extended frame with its title, artworks, details and captions. This nested structure creates a continuous vertical journey with independent horizontal exploration.

Reusable components, text styles and variables keep controls and presentation consistent. Complete paintings provide title, year and collection/location; selected crops add a short anecdote and a gold button for an optional explanation.

The main technical decisions are:

- **Focused overlays:** opening a helper covers the surrounding gallery and centres the crop and explanation on the chapter background.
- **Explicit close targets:** × and clicks outside the gold-bordered panel dismiss the helper; clicking its text keeps it open.
- **One opening per click:** each live button has one overlay-opening action, preventing stacked copies that require repeated closing clicks.
- **Independent hover feedback:** mouse-enter and mouse-leave events toggle the existing warm reflection through a Boolean variable, without switching component variants.
- **Stored translations:** the selector updates bound text variables for anecdotes; helper opening actions display the corresponding saved language panel. Both follow the same selected language.
- **Language-aware fitting:** font size, wrapping and panel placement accommodate different text lengths and writing systems without rewriting the content.

## Design references - DATALAND

**[dataland.art](https://dataland.art/), the website of DATALAND, the Museum of AI Arts in Los Angeles, was a direct design reference for this project.** The large opening video and partially visible neighbouring content informed the presentation of Caravaggio’s paintings and storytelling.

| Reference | Design characteristic | Application to Caravaggio |
| --- | --- | --- |
| **Near-full-screen opening video** | Moving imagery dominates the opening view and establishes an atmosphere before visitors begin exploring | A large introductory video occupies most of the opening screen beneath the Caravaggio title, introducing the mood of LIGHT, SHADOW and BLOOD |
| **Neighbouring content visible at the sides** | A central item remains the focus while fragments at the edges reveal that more content is available | Paintings, details and captions remain partly visible beside the central item, inviting horizontal scrolling through each chapter |

### An immersive opening video

The opening video’s **near-full-screen presentation is explicitly inspired by DATALAND**. Adapted to an introductory montage about Caravaggio, with the project title and language selector framing the experience.

| DATALAND - opening video reference | Caravaggio - opening video in the prototype |
| --- | --- |
| ![DATALAND homepage with a large immersive opening video](assets/screenshots/dataland-opening-video-reference.png) | ![Caravaggio opening screen with its large introductory video below the title](assets/screenshots/opening-preview.png) |

This reference concerns the **presentation and visual impact of the video**. The source credits for the Caravaggio montage are documented separately in [Credits](docs/credits.md#introductory-audiovisual-material).

#### Chapter titles synchronised with the video

As the opening montage plays, the chapter links glow in sequence at moments tied to the paintings on screen. **Light** appears over *Basket of Fruit*, **Shadow** glows as Goliath’s face emerges, and **Blood** turns red during *The Beheading of Saint John the Baptist*. The main title fades out during the sequence and returns after the final highlight. The chapter titles also link directly to their galleries.

| Light | Shadow | Blood |
| --- | --- | --- |
| [![Light title above a close-up of fruit and leaves in Basket of Fruit](assets/screenshots/home-video-highlight-light.png)](assets/screenshots/home-video-highlight-light.png) | [![Shadow title glowing above Goliath’s face in deep shadow](assets/screenshots/home-video-highlight-shadow.png)](assets/screenshots/home-video-highlight-shadow.png) | [![Blood title glowing red above Saint John lying on the ground](assets/screenshots/home-video-highlight-blood.png)](assets/screenshots/home-video-highlight-blood.png) |

### Preface

![English preface with three indented paragraphs on a textured green background and navigation arrows above and below](assets/screenshots/website-preface.png)

- The preface introduces Caravaggio's life and the themes of Light, Shadow and Blood before visitors enter the galleries. It was added following Charmian's usability feedback.
- The preface follows the selected language across all eight site languages. The up arrow returns to the opening video and the down arrow leads to Light.

### Making horizontal exploration intuitive

Artworks and captions are deliberately **partially visible at the left and right edges** of the gallery. These glimpses show that the composition continues beyond the viewport and invite visitors to scroll sideways. The central detail stays in focus while neighbouring images and text act as navigation cues.

This design choice was inspired by **[dataland.art](https://dataland.art/), the website of DATALAND, the Museum of AI Arts in Los Angeles**. In particular, its presentation of a central item with neighbouring content visible at the sides informed the horizontal exploration in this project.

| Caravaggio prototype - neighbouring artworks visible at the edges | Design reference - dataland.art |
| --- | --- |
| ![BLOOD gallery with a central detail and parts of neighbouring artworks visible at both edges](assets/screenshots/horizontal-scroll-side-previews.png) | ![Screenshot of dataland.art showing central and partially visible neighbouring text](assets/screenshots/dataland-design-reference.png) |

The website uses a dot navigation bar, centred scroll snapping and mouse dragging for horizontal exploration. A slim horizontal scrollbar is available in the smallest windows when the dot bar would overlap the content.

[Read the detailed architecture and implementation notes](docs/prototype-notes.md).

## Design references - Apple

**[Apple’s website](https://www.apple.com/it/) was another direct design reference.** Contrasting sections and centred images surrounded by empty space informed the chapter backgrounds and artwork presentation.

| Design characteristic | Application to Caravaggio |
| --- | --- |
| **Contrasting section backgrounds** | Distinct cream, charcoal and warm beige backgrounds separate LIGHT, SHADOW and BLOOD and give each chapter its own atmosphere |
| **Centred images with empty space around them** | Paintings and selected details become the visual focus, with restrained backgrounds and generous space around them |

| Apple reference | Caravaggio chapter backgrounds |
| --- | --- |
| ![Apple website reference showing contrasting light and dark sections and centred imagery surrounded by empty space](assets/screenshots/apple-contrast-and-negative-space-reference.png) | ![Caravaggio prototype showing the contrasting backgrounds of LIGHT, SHADOW and BLOOD](assets/screenshots/caravaggio-contrasting-section-backgrounds.png) |

### Why this connects to Caravaggio

Caravaggio’s reduced backgrounds concentrate attention on figures. This characteristic connects with the centred imagery and restrained backgrounds used in the website references.

Applied in the prototype through restrained backgrounds, centred imagery and space around the artworks. The contrasting chapters and image spacing support the focus on paintings and selected details.

## Three chapters

| LIGHT | SHADOW | BLOOD |
| --- | --- | --- |
| Light, matter and the presence of the sacred. | Human imperfection, scandal and the painter’s personal struggles. | Violence, mortality and the search for protection. |
| [![LIGHT chapter opening](assets/screenshots/light-chapter.png)](assets/screenshots/light-chapter.png) | [![SHADOW chapter opening](assets/screenshots/shadow-chapter.png)](assets/screenshots/shadow-chapter.png) | [![BLOOD chapter opening](assets/screenshots/blood-chapter.png)](assets/screenshots/blood-chapter.png) |

### Language selection across anecdotes and helpers

The language selector applies to both the **short anecdotes beneath the artwork details** and the **longer explanations opened through the gold helper buttons**. Selecting a language displays the corresponding stored translations throughout the website, so visitors can explore both levels of storytelling in their chosen language.

The website examples below show anecdotes in Italian and English; the helper screenshots that follow show longer explanations in Polish, German and Japanese. The Assessment 1 Figma prototype retains its eight saved language versions. The website loads stored JSON translations without runtime translation API calls.

| SHADOW - Saint Matthew and the Angel · Italian | BLOOD - Judith Beheading Holofernes · English |
| --- | --- |
| ![Assessment 2 website showing Saint Matthew and the Angel with its Italian anecdote](assets/screenshots/shadow-matthew-anecdote-it-assessment-2.png) | ![Assessment 2 website showing the Judith detail with its English anecdote](assets/screenshots/blood-judith-anecdote-en-assessment-2.png) |

*These screenshots show the Assessment 2 website.*

## Focused helpers

Opening a helper replaces the surrounding gallery with the selected image, the chapter background and a gold-bordered explanation. The interaction keeps attention on one detail and avoids overlapping text from neighbouring artworks.

### LIGHT - Basket of Fruit · Polish

![Basket of Fruit detail with its Polish helper](assets/screenshots/light-basket-helper-pl.png)

### BLOOD - The Beheading of Saint John the Baptist · German

![The painter’s signature in blood with its German helper](assets/screenshots/blood-signature-helper-de.png)

### BLOOD - Saint Jerome · Japanese

![Assessment 2 website showing the Saint Jerome detail and Japanese explanation with an internal gold scrollbar](assets/screenshots/saint-jerome-helper-ja-assessment-2.png)

The Polish and German examples show the Assessment 1 prototype’s overlay frames. The Japanese example shows the Assessment 2 website, where explanations open in a native HTML `dialog` with keyboard support, an internal scrollbar for longer text and focus returning to the opening button when it closes. [Read the prototype notes](docs/prototype-notes.md) and [the WHATWG HTML Living Standard and W3C WCAG 2.2 Accessibility review](docs/whatwg-html-living-standard-and-w3c-wcag-2.2-accessibility.md).

### Button feedback

The website’s gold Medusa buttons and explanation close control brighten with a gold glow when hovered or focused with the keyboard.

After each page load, a blue hand appears beside the first Medusa button that becomes visible. Its tapping gesture repeats in time with the Medusa’s gold glow to indicate that the button opens an explanation. The hand and automatic glow stop when a Medusa button is activated. Refreshing the page restores the hint. With reduced motion enabled, the hand remains still and the automatic glow is disabled.

<img src="assets/screenshots/medusa-hand-hint-assessment-2.png" alt="Basket of Fruit detail with the gold Medusa button and blue hand hint on the Assessment 2 website" width="960" />

## Eight languages

**Italian · English · German · French · Simplified Chinese · Japanese · Polish · Dutch**

<img src="assets/screenshots/language-selector.png" alt="The eight-language selector in the Figma prototype, with Italian selected" width="280" />


The website content archive contains **20 details**, each with a short anecdote and a longer explanation in eight languages, giving **320 text entries**. Stored translations also cover artwork descriptions, gallery labels, Credits and the complete Accessibility document. The language selector loads the saved text and updates the reading language of translated content and controls.

Italian anecdotes and explanations were written for the project. The website uses [the multilingual content archive](data/texts.json), [artwork descriptions and gallery labels](data/whatwg-screen-reader-artwork-descriptions.json), [complete-artwork captions](data/artwork-captions.json), [screen-reader control labels](scripts/whatwg-screen-reader-controls.js), [Credits translations](data/credits-translations.json) and [Accessibility document translations](data/whatwg-accessibility-translations.json).

[Read the Assessment 1 multilingual text archive](docs/translations/caravaggio-anecdotes-and-helpers-8-languages.txt)

## Academic context

| | |
| --- | --- |
| **Name** | Alessandro Benevelli |
| **University** | [Open Institute of Technology - OPIT](https://www.opit.com/) |
| **Degree** | Bachelor of Science (Honours) in Computer Science |
| **Course** | COMP-2002 - Web Development, Fall 2026 |
| **Professor** | Filip Biały |
| **Current deliverable** | Assessment 3 - Complete web development project (in progress) |

The project spans all three course assessments.

| Milestone | Deliverable | Deadline |
| --- | --- | --- |
| **Assessment 1** | Detailed interactive prototype | 27 October 2026 |
| **Assessment 2** | Working web development project | 1 December 2026 |
| **Assessment 3** | Complete web development project | 5 January 2027 |

[Full work plan](docs/work-plan-2026-2027.md)

## Website implementation

Implemented in HTML, CSS and JavaScript. Hosted on Amazon S3 through CloudFront with HTTPS.

| Feature | Implementation |
| --- | --- |
| **Chapter navigation** | Vertical scroll snapping centres chapters and restores their horizontal position to the section title |
| **Gallery navigation** | Horizontal snapping, mouse dragging, dot buttons and a scrollbar for the smallest windows |
| **Responsive layouts** | Artwork, captions and navigation adapt to desktop, tablet and smaller windows |
| **Explanation dialogs** | Native HTML dialogs with Escape handling, focus restoration and text scrolling inside the bordered panel while the artwork detail remains stationary |
| **Eight languages** | Stored translations for section titles, complete-artwork captions, anecdotes, explanations, artwork descriptions, control labels, Credits and the complete Accessibility document |
| **Video controls** | Play, pause and sound controls, with a translated montage description and music credit for screen readers |
| **Information gallery** | Three adjacent panels for Accessibility, Credits and the Guest Book |
| **Reduced motion** | Gallery navigation, information-screen navigation and the Medusa hint respect the reduced-motion preference |

### Accessibility

The [WHATWG HTML Living Standard and W3C WCAG 2.2 Accessibility review](docs/whatwg-html-living-standard-and-w3c-wcag-2.2-accessibility.md) records the HTML implementation and accessibility checks. Its [online reading screen](https://dgn3qdx78alyc.cloudfront.net/#accessibility) is available in eight languages. The [development log](docs/development-log.md) records the project’s progress.

<img src="assets/screenshots/accessibility-screen-assessment-2.png" alt="Assessment 2 website Accessibility screen with the technical document, gold scrollbar and side navigation arrow" width="960" />

#### Windows contrast themes

With the Windows Aquatic contrast theme, the Medusa emblems and the play control follow the system button colour. Section arrows, gallery dots and the Guest Book form also remain visible.

| Guest Book | Shadow gallery |
| --- | --- |
| [![Guest Book in the Windows Aquatic contrast theme, with cyan section arrows, white form borders and dated signatures](assets/screenshots/contrast-theme-aquatic-guestbook.png)](assets/screenshots/contrast-theme-aquatic-guestbook.png) | [![Goliath detail in the Windows Aquatic contrast theme, with a white Medusa emblem above the French anecdote and cyan gallery controls](assets/screenshots/contrast-theme-aquatic-shadow-goliath.png)](assets/screenshots/contrast-theme-aquatic-shadow-goliath.png) |

[Detailed behaviour and prototype limitations](docs/prototype-notes.md#9-figma-behaviour-versus-planned-website-behaviour) · [Full work plan](docs/work-plan-2026-2027.md)

## Guest Book

The live Guest Book is connected to its AWS backend. Its cover opens to a scrollable, ruled page where visitors can leave a first name and surname. Approved signatures appear with the date of signing, which the server assigns in UTC. [Open the Guest Book](https://dgn3qdx78alyc.cloudfront.net/#guestbook)

| Closed cover | Open page |
| --- | --- |
| [![Black Guest Book cover with a gold geometric border](assets/guestbook/cover.png)](assets/guestbook/cover.png) | [![Open Guest Book page with first-name and surname fields, a sign button and dated signatures](assets/screenshots/guestbook-open.png)](assets/screenshots/guestbook-open.png) |

### How it works on AWS

| AWS service | Role |
| --- | --- |
| **Amazon S3 and Amazon CloudFront** | Serve the exhibition and its Guest Book interface. A separate, private S3 location holds the moderation policy. |
| **Amazon API Gateway** | Provides the HTTP routes to submit a signature and retrieve approved entries. |
| **AWS Lambda** | Runs the Python backend, validates submissions and assigns the UTC timestamp after approval. |
| **Amazon Bedrock** | Runs Amazon Nova Lite to assess both fields together against the moderation policy. |
| **Amazon DynamoDB** | Stores approved names and their timestamps. The list returns up to 100 approved signatures, newest first. |
| **Amazon CloudWatch** | Records request metadata and backend errors. The application logs the failed stage and exception type without including submitted names. |

The Python **Policy Agent** normalises names to Unicode NFC and requires 1 to 14 letters per field. For valid inputs, it reads the private JSON policy from S3 and sends it to Amazon Nova Lite as grounding. The model assesses the two fields together for profanity, insults, disguised or split expressions and attempts to override the moderation instructions. Lambda publishes a signature only when the model explicitly returns `approve`. Uncertain or malformed decisions and service errors leave the signature unpublished. Automated moderation has limited coverage of dialects and phonetic variants. The notebook approach comes from the Amazon Bedrock bootcamp of the Amazon University Engagement Program, where a policy agent combined several guardrails. The Guest Book adapts the same idea to name moderation. [Python source for the deployed Policy Agent](scripts/policy_agent.py) · [Policy Agent notebook](notebooks/guestbook-policy-agent.ipynb) · [Guest Book architecture](docs/guestbook-architecture.md)

## Repository guide

| File | Purpose |
| --- | --- |
| [Assessment 1 - submitted report](docs/Alessandro_Benevelli_COMP-2002_Assessment_1.pdf) | Submitted prototype report, preserved in its original form with the university APA-format cover |
| [Prototype notes](docs/prototype-notes.md) | Navigation, helpers, language selection, verification and Figma limitations |
| [Work plan](docs/work-plan-2026-2027.md) | Development phases from October 2026 to January 2027 |
| [Translation archive](docs/translations/caravaggio-anecdotes-and-helpers-8-languages.txt) | Italian anecdotes and helpers alongside all seven translations |
| [Credits](docs/credits.md) | Project contribution, visual references and media sources |
| [Screenshots](assets/screenshots) | Assessment 1 prototype captures, website examples and design references |
| [WHATWG HTML Living Standard and W3C WCAG 2.2 Accessibility](docs/whatwg-html-living-standard-and-w3c-wcag-2.2-accessibility.md) | HTML implementation and accessibility checks |
| [Development log](docs/development-log.md) | Website development milestones |
| [Guest Book Policy Agent](scripts/policy_agent.py) | Python source for signature validation, moderation and storage on AWS |

All project documentation is in English. The translation archive retains its multilingual content.

<img src="assets/screenshots/credits-screen-assessment-2.png" alt="Assessment 2 website Credits section with project background and the side arrow to Accessibility" width="960" />

**OpenAI Codex** assisted with website development, testing, and project documentation. [Full project credits](docs/credits.md#project-contribution)

## Opening video and music credits

The website opens with a 62.5-second montage produced for this project. It uses seven reproductions of Caravaggio’s paintings marked as public domain on Wikimedia Commons. Moving light, close-ups and dissolves lead through Light, Shadow and Blood, ending on Judith’s face. The video is hosted on AWS.

[*A Kind Of Hope*](https://www.scottbuckley.com.au/library/a-kind-of-hope/) by Scott Buckley is released under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The montage uses an excerpt from 4:26.5 to 5:29, with fades.

[Video, painting and music sources](docs/credits.md#introductory-audiovisual-material).

## Copyright and usage

Copyright © 2026 Alessandro Benevelli. All rights reserved.

This repository contains an original academic project developed for COMP-2002 Web Development at the Open Institute of Technology (OPIT).

No permission is granted to reproduce, redistribute, modify or commercially exploit the original project materials without prior authorization, except as permitted by applicable law.

The copyright notice covers the original project materials. Third-party reproductions and music retain their individual terms. The excerpt of *A Kind Of Hope* by Scott Buckley remains licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

See [LICENSE](LICENSE) and [LICENSING.md](LICENSING.md).

---

Designed and developed for COMP-2002 at OPIT. University and course references identify the academic context; they do not imply institutional endorsement.
