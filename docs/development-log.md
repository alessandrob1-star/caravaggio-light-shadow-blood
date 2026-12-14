# Development Log

**9 November 2026**

- Created a private Amazon S3 bucket in Frankfurt, with encryption and versioning enabled.
- Configured CloudFront to serve the website over HTTPS, with caching and security headers.
- Configured access logs in CloudWatch with seven-day retention.
- Set a total budget of $100, with email alerts at $50, $80 and $100.
- Uploaded `index.html` and `styles.css` to Amazon S3 and verified their delivery through CloudFront. [PR #10](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/10)

**12 November 2026**

- Added the Caravaggio title, painter’s name and chapter navigation. [PR #12](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/12)
- Applied Cormorant Garamond Medium and adjusted the header layout for desktop and smaller screens. [PR #12](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/12)
- Added the introductory video with muted autoplay, looping playback and responsive sizing. [PR #13](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/13)
- Set English as the default page language and updated the navigation labels and video fallback text. [PR #13](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/13)
- Added the Light chapter background, title and horizontal gallery container. [PR #14](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/14)

**13 November 2026**

- Added artworks, detail crops, anecdotes and artwork captions to Light, Shadow and Blood. [PR #15](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/15)
- Shared the gallery styles and navigation logic across all three sections. [PR #15](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/15)
- Checked horizontal scrolling, image loading and caption visibility on desktop and smaller screens. [PR #15](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/15)
- Added the Medusa eyes helper with a centred crop and explanation panel. [PR #17](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/17)
- Added closing through the X button, an outside click or Escape, with keyboard focus restored afterwards. [PR #17](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/17)
- Separated its anecdote and helper text into an eight-language JSON archive. [PR #17](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/17)
- Checked content loading and layout on desktop and smaller screens. [PR #17](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/17)
- Updated the footer with the full university name, degree and course information, linking to the OPIT degree programme page. [PR #16](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/16)
- Deployed and verified the Medusa helper on AWS. [PR #17](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/17)
- Published release v2.51 - First crop explanation.

**14 November 2026**

- Completed the helpers for all six Light detail crops. [PR #19](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/19)
- Added their anecdotes and explanations in eight languages to the JSON archive. [PR #19](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/19)
- Kept the crop and close button visible while longer explanations scroll on small screens. [PR #19](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/19)
- Deployed the update to AWS and checked mouse and keyboard interactions. [PR #19](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/19)
- Completed the helpers for all eight Shadow detail crops. [PR #20](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/20)
- Added their anecdotes and explanations in eight languages to the JSON archive. [PR #20](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/20)
- Completed the helpers for all six Blood detail crops. [PR #21](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/21)
- Added their anecdotes and explanations in eight languages to the JSON archive. [PR #21](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/21)
- Added the eight-language selector for anecdotes and helper explanations. [PR #22](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/22)
- Connected the selector to the stored translations. [PR #22](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/22)
- Connected navigation labels and section titles to the eight-language selector. [PR #23](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/23)
- Adjusted section title sizing for narrow screens. [PR #23](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/23)

**15 November 2026**

- Added introductory video sound controls and playback guidance. [PR #24](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/24)
- Refined video spacing, keyboard access and cache handling. [PR #24](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/24)
- Added centred gallery snapping, dot navigation and mouse dragging. [PR #25](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/25)
- Refined section heights, opening video spacing and individual artwork positions in Light. [PR #25](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/25)

**16 November 2026**

- Refined individual artwork and crop spacing in Shadow. [PR #26](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/26)
- Refined individual artwork and crop spacing in Blood. [PR #27](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/27)

**18 November 2026**

- Added automatic return to chapter titles when changing sections vertically. [PR #28](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/28)
- Added bidirectional arrows for navigation between Home and the three chapters. [PR #29](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/29)
- Added automatic vertical section snapping and centred chapter alignment. [PR #30](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/30)

**23 November 2026 - v2.79**

- Merged centred vertical section snapping into the main branch. [PR #30](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/30)
- Hid previous gallery bars while keeping the upward arrows visible and adjusted the position of Shadow’s navigation controls. [PR #31](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/31)

**24 November 2026 - WHATWG HTML Living Standard and W3C WCAG 2.2 Accessibility (AAA)**

- Matched the language of gallery title buttons to their translated headings (v2.80). [PR #32](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/32)
- Moved keyboard focus to the selected chapter heading and manually checked all three chapters with NVDA and Chrome. [PR #33](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/33)

**26 November 2026 - WHATWG HTML Living Standard and W3C WCAG 2.2 Accessibility (AAA)**

- Published alternative text and short gallery labels in eight languages for all nine images in Light. [PR #34](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/34) · [PR #35](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/35)
- Verified all 72 image descriptions and 72 gallery labels with NVDA and Chrome on the live site. In all eight languages, checked the six anecdotes and explanations and confirmed that Escape closes each dialog and returns focus to its opening button. [PR #35](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/35)
- Published Shadow’s alternative text and gallery labels in eight languages. Verified 112 descriptions and 112 labels on the live site with NVDA and Chrome, and checked all eight anecdotes and explanations in each language, including focus restoration after Escape. [PR #36](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/36)

**27-28 November 2026 - WHATWG HTML Living Standard and W3C WCAG 2.2 Accessibility (AAA)**

- Published alternative text and gallery labels for all ten images in Blood in eight languages. Verified the descriptions, gallery labels, anecdotes, explanations and focus restoration with NVDA and Chrome. [PR #37](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/37)
- Aligned the live AWS site with GitHub and documented the HTML implementation and accessibility checks. [PR #38](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/38)
- Published v2.86 and merged the responsive, tablet and multilingual accessibility updates in [PR #41](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/41), [PR #42](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/42) and [PR #43](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/43).
- Updated the README for Assessment 2 and revised the project descriptions into impersonal wording. [PR #43](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/43)
- Extended the 44 × 44 gallery button targets to intermediate window sizes, enlarged the compact language selector target to 60 × 44 CSS pixels, and set the main chapter links and section arrows to a minimum target size of 44 × 44 CSS pixels. [PR #41](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/41) · [PR #44](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/44)
- Increased the selected-language text contrast to approximately 7.46:1 and retained Blood text contrast at 7.106:1. [PR #40](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/40) · [PR #44](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/44)
- Narrowed explanation text columns and set line height to 1.5. Verified all 160 explanations in eight languages and tested the line-height change at five viewport sizes. [PR #44](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/44)
- Adapted gallery navigation to system contrast themes and recorded the verified results in the technical document. [PR #44](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/44)
- Added the Credits section below Blood with project background, audiovisual and image credits, and LinkedIn and GitHub profile links. [PR #45](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/45)
- Refined the Credits text layout and first-line paragraph indentation, and added reversible arrow navigation between Blood and Credits. [PR #45](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/45)
- Added Credits translations in all eight site languages, including headings, repository-link text and social-profile labels. [PR #47](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/47)
- Moved the site footer inside Credits and checked translated content, layout, language attributes and navigation on AWS. [PR #47](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/47)
- Published v2.90 - Credits and refinements, and merged the README screenshot and multilingual Credits updates in [PR #46](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/46) and [PR #47](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/47).
- Recorded the verified Credits contrast, target sizes, multilingual layout and browser checks in the technical document. [PR #48](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/48)
- Added the page description and a cropped Medusa favicon, and updated the COMP-2002 footer link. [PR #48](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/48)
- Added introductory video descriptions in eight languages, exposed before the music credit for screen readers. [PR #39](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/39) · [PR #48](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/48)
- Updated the guestbook status in the README and revised the project credits for the current website. [PR #48](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/48)
- Verified video descriptions, reading languages, keyboard playback controls and target sizes on AWS, and recorded the results in the technical document. [PR #48](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/48)
- Added screenshots of Windows high-contrast gallery navigation, a narrow-screen explanation and the NVDA Speech Viewer transcript to the technical document, and updated the v2.93 release notes.
- Added a blue Medusa interaction hint with synchronised emblem feedback after each page load, stopping on activation and respecting reduced-motion preferences. Removed the OPIT and COMP-2002 footer links. [PR #49](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/49)
- Kept long explanations inside the bordered text panel. Verified all 20 English explanations on AWS at three viewport sizes, confirming that text scrolling leaves the crop stationary, and recorded the 60 checks in the technical document. [PR #50](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/50)
- Added the Accessibility screen to the left of Credits with a reversible side arrow, keyboard focus management and reduced-motion support. Removed the unrelated footer note from the technical document and kept visual examples in the repository document. [PR #51](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/51)
- Added the complete online technical document in all eight site languages through a separate translation archive. Updated reading-language attributes, paragraph indentation and responsive criteria-table labels and layout. [PR #51](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/51)
- Verified all eight languages on AWS at three viewport sizes, including reference links, contained text, table layout and keyboard navigation, and recorded the automated browser checks in the technical document. [PR #51](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/51)
- Published v2.94 - Final interaction and layout refinements and v2.95 - Accessibility screen and Credits navigation.
- Updated visible titles, dates and collection or status notes for all 13 complete artworks in eight languages. Verified all 104 captions on AWS and replaced the Italian Saint Matthew and English Judith README screenshots with current website images.

**3 December 2026**

- Added an adjustable volume slider to the introductory video, translated its label into all eight languages and muted playback when the volume reaches zero, following feedback from human tester Dario ([PR #52](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/52), release v3.0.0).
- Moved the Play, sound and volume controls together into the black band below the video ([PR #53](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/53)).
- Synchronized the animated texture across the Caravaggio, Michelangelo Merisi and chapter titles with the introductory video. Timed highlights show Light, Shadow and Blood in sequence, temporarily hiding the other titles. Added tactile Medusa feedback to the Light, Shadow and Blood links on pointer hover, following feedback from human tester Charmian. Retained keyboard focus feedback and respected reduced-motion and forced-colors settings ([PR #54](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/54), release v3.1.0).
- Added the preface between the introductory video and Light following feedback from human tester Charmian. Applied the antique-green background, first-line paragraph indents and navigation arrows ([PR #55](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/55), release v3.2.0).
- Added the preface in all eight languages and refined the English, French, German, Dutch, Polish and Chinese translations. Fixed the language selector so duplicate module imports do not close its menu ([PR #56](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/56), release v3.2.1).
- Deployed the standalone Guest Book backend in Frankfurt. AWS Lambda ran the Python Policy Agent, which read a private moderation policy from S3 and used Amazon Nova Lite on Amazon Bedrock to evaluate names. DynamoDB stored approved signatures with server-generated UTC timestamps.

**6 December 2026**

- Expanded the opening video's screen-reader description in all eight languages to identify the seven paintings in playback order and describe key visual details, lighting changes and the closing close-up of Judith. Documented how the description is linked to the video and announced before the music credit.
- Replaced the opening video with an original 62.5-second montage of seven public domain Caravaggio reproductions and an excerpt from *A Kind Of Hope* by Scott Buckley under CC BY 4.0. Retimed the Light, Shadow and Blood highlights and updated the README, licensing notes, Credits and screen-reader announcements (PR #58, release v3.3.0). [PR #58](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/58)
- Documented the video-synced chapter titles with new README screenshots in playback order. [PR #59](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/59)
- Updated the assessment status, identified v3.x as the Assessment 3 release series and linked the CC BY 4.0 legal code for the music excerpt. [PR #60](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/60) · [PR #61](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/61)
- Added the preface screenshot to the README with its purpose and the related feedback from Charmian. [PR #62](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/62)
- Documented the multilingual screen-reader description of the opening video in the accessibility document. [PR #64](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/64)

**7 December 2026**

- Set the opening video's initial volume to 10% after Massimo reported that it started too loudly and said he would prefer it to start muted during the 6 December usability test. Kept sound enabled at a lower level. [PR #65](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/65)
- Updated the gallery controls at widths of 400 CSS pixels or less after Dario reported that the arrows and gallery controls were too small on mobile and Massimo reported that the controls for moving between artworks were hard to see. Removed the bar background, enlarged the dots and made the vertical arrows visible on keyboard focus. [PR #66](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/66)
- Stopped the opening montage after one play, held on Judith's final close-up and restored the home titles. Pressing Play again restarts the montage from the beginning. [PR #67](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/67)
- Merged the eight-language screen-reader description into the website code. [PR #68](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/68)
- Added a link in the opening montage credits to Article 108(3-bis) of the Italian Cultural Heritage and Landscape Code. [PR #69](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/69)
- Let visitors scroll from the top of Credits back to Blood with the mouse wheel, following Massimo's usability feedback, and added a dot bar that shows and switches the active information panel. [PR #73](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/73)
- Updated the website and repository credits, the licensing and prototype notes, and replaced first-person wording in the README. [PR #71](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/71) · [PR #72](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/72) · [PR #74](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/74)
- Recorded PRs #65 to #69 in the development log and described the narrow-screen gallery markers in the accessibility document. [PR #70](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/70)

**8 December 2026**

- Verified the live Guest Book to the right of Credits. The cover opens to a ruled page where visitors can add a first name and surname and read approved signatures with their signing dates.
- Verified the public API Gateway connection to Lambda. The read route returned approved entries from DynamoDB and a submission with a numeric first name was rejected before moderation.
- Documented the live Guest Book in the README with the cover and open-page screenshots, the AWS service roles and the Python Policy Agent source. [PR #115](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/115)
- Added explanatory comments to the complete source code: page structure, styles, scripts and assets, in 40 focused pull requests (PRs #75 to #114, release v3.3.2).
- Recorded the live Guest Book deployment and the API checks in the README and the development log. [PR #116](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/116)

**9 December 2026**

- Brought the live Guest Book frontend, its implementation notes and the runnable Policy Agent notebook into the repository. [PR #117](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/117)
- Resolved the ARIA validation errors reported by Dr Filip Biały in the Assessment 2 feedback by giving the information panel containers roles that support accessible names. [PR #118](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/118)
- Optimised 16 JPEG images, including the opening poster, without changing pixels or dimensions, as the first step of the media loading improvements suggested by Dr Filip Biały. [PR #119](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/119)
- Centred the section arrow graphics on their ovals at every window size, following Dario's feedback. [PR #120](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/120)

**11 December 2026**

- Re-encoded the 10 largest artwork images as progressive JPEGs at quality 90, reducing them from 102.9 MB to 30.6 MB with unchanged dimensions. [PR #121](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/121)

**12 December 2026**

- Added touch swipe navigation between gallery items, following Massimo's feedback on mobile dragging. [PR #122](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/122)
- Added the completed feedback forms from the four usability tests. [PR #123](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/123)
- Restored all chapter titles when the opening montage is paused, following David's feedback. [PR #124](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/124)
- Reset the Accessibility, Credits and Guest Book panels when the visitor leaves the section, following David's feedback. [PR #125](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/125)
- Replaced the cross in the artwork explanation dialog with a back arrow, following the feedback from Dario and David. [PR #126](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/126)
- Remembered the selected language between visits through browser storage, following Massimo's feedback. [PR #128](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/128)
- Kept the play control and the Medusa emblems visible in Windows contrast themes, following the feedback from Massimo and Charmian. [PR #129](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/129)
- Credited the Amazon Bedrock bootcamp of the Amazon University Engagement Program as the origin of the Policy Agent notebook approach. [PR #130](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/130)

**14 December 2026**

- Added an accessibility settings panel, opened from an accessibility icon beside the language selector, following the feedback from Charmian and David. A native modal `dialog` offers text size (standard, large, extra large), contrast (standard, high) and an option to hide the gallery dots and section arrows. Choices are remembered in the browser and the panel is translated into eight languages. [PR #131](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/131)
- Deferred the download of the 34 gallery images and the Guest Book cover with `loading="lazy"`, so no artwork image is requested at first load. [PR #132](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/132)
- Added a light version of the introductory video (12.6 MB instead of 83.7 MB) as an option in the settings panel, selected automatically when the browser reports a data saving mode. [PR #133](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/133)
- Deployed each change to AWS and verified it on the live site before opening its pull request.
- Recorded the December changes in the development log, the feedback summary and the accessibility document. [PR #134](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/134)
- Linked the development log entries to their pull requests, moved the feedback summary next to the feedback forms and removed the work plan and the submitted Assessment 1 report. [PR #135](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/135)
- Reorganised the README to present the finished exhibition first, with a features table, the accessibility settings and a summary of the usability tests, and marked Assessment 3 as complete. [PR #136](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/136) · [PR #137](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/137)
- Added the accessibility settings and media loading section to the online Accessibility document in all eight languages. [PR #138](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/138)
- Completed the code comment review of the stylesheets and scripts. [PR #139](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/139)
- Updated the development assistance credit in the README, the credits document and the website Credits.
- Published release v3.4.0 - Accessibility settings, usability fixes and final review.
- Completed a final review of the repository: stopped tracking Python cache files, made the professor's title and the feedback dates uniform, updated the accessibility document header and its narrow-screen target sizes in all eight languages, commented the remaining rules, listeners and HTML blocks, and removed unused screenshots. Deployed the content changes to AWS and verified them on the live site. [PR #140](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/140)
