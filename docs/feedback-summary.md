# User feedback summary

Completed feedback forms for the four usability tests are in [user-feedback-forms](user-feedback-forms/).

## Dario · December 2, 2026

- Section arrows move out of alignment with their oval backgrounds when the window is resized. Fixed on December 9, 2026 in [#120](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/120).
- The gallery navigation bar and arrows are too small on a Xiaomi 14. Fixed on December 7, 2026 in [#66](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/66).
- Add a volume control to the opening video. Fixed on December 3, 2026 in [#52](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/52), [#53](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/53).
- Use a back arrow in artwork explanation dialogs in place of the ×. Fixed on December 12, 2026 in [#126](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/126).
- Use a scrollbar for horizontal navigation through the artworks. Not implemented. The gallery keeps its own navigation bar, designed with inspiration from DATALAND.

## Charmian · December 2, 2026

- Add an accessibility settings panel, opened from a settings or accessibility icon, to adjust font size and contrast. Fixed on December 14, 2026 in [#131](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/131).
- Some icons are hidden in Windows high-contrast themes such as Aquatic. Fixed on December 12, 2026 in [#129](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/129).
- Make the main menu clearer by adding visual feedback when hovering over the Light, Shadow and Blood titles on the home page. Fixed on December 3, 2026 in [#54](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/54).
- Add a preface below the home page to introduce the journey through the website. Fixed on December 3, 2026 in [#55](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/55), [#56](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/56).

## Massimo · December 6, 2026

- The controls for moving between artworks are hard to see on mobile. Fixed on December 7, 2026 in [#66](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/66).
- Horizontal dragging requires too much finger travel on mobile. Fixed on December 12, 2026 in [#122](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/122).
- The opening video starts too loudly. Muted playback at the start would be preferable. Fixed on December 7, 2026 in [#65](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/65), starting at 10% volume as a compromise rather than muted.
- The Play button is no longer visible in high-contrast mode. Fixed on December 12, 2026 in [#129](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/129).
- The Medusa icon has insufficient contrast in high-contrast mode. Fixed on December 12, 2026 in [#129](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/129).
- The selected language is not saved in a cookie. Fixed on December 12, 2026 in [#128](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/128), using browser storage.
- A link disappears after playing the opening video. Fixed on December 7, 2026 in [#67](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/67) and confirmed on the live site on December 12, 2026.
- Upward scrolling from the last section does not take the visitor to the previous section. Fixed on December 7, 2026 in [#73](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/73).
- Add a way to zoom in on the artworks. Not implemented. The visit leads through selected details of each painting rather than free zoom.
- Animate the opening of the Medusa explanation dialog. Not implemented.

## David · December 7, 2026

- Pausing the opening video during the title sequence leaves the remaining chapter links hidden until the page is refreshed. Fixed on December 12, 2026 in [#124](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/124).
- Mouse dragging is clear enough that the gallery dot bars and arrows could be hidden. Fixed on December 14, 2026 in [#131](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/131), as an option in the accessibility settings panel.
- Use a back arrow in artwork explanation dialogs in place of the ×. Fixed on December 12, 2026 in [#126](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/126).
- After leaving Credits or Accessibility, the panel stays partly scrolled and its text remains visible below Blood. Fixed on December 12, 2026 in [#125](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/125).

## Dr Filip Michal Biały · December 8, 2026

- Feedback on HTML validation and accessibility. Several `div` elements carry `aria-label` or `aria-labelledby` without a suitable role. Some controls lack an accessible name. Fixed on December 9, 2026 in [#118](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/118).
- Feedback on media loading. Check that every image and the introductory video load reliably, with appropriate fallbacks for slow or missing files. Addressed on December 9, 11 and 14, 2026 in [#119](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/119), [#121](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/121), [#132](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/132), [#133](https://github.com/alessandrob1-star/caravaggio-light-shadow-blood/pull/133): lighter images, deferred image loading and an optional light version of the introductory video.
