import { getControlLabels } from "./whatwg-screen-reader-controls.js?v=20261207-video-description";

// Select the introductory video, its controls and the feedback areas.
const introVideo = document.getElementById("intro-video");
const audioButton = document.getElementById("video-audio-button");
const volumeControl = document.getElementById("video-volume-control");
const playbackButton = document.getElementById("video-playback-button");
const audioStatus = document.getElementById("video-audio-status");
const musicStatus = document.getElementById("video-music-status");
const videoDescription = document.getElementById("intro-video-description");
const siteHeader = document.querySelector(".site-header");
// Set the start and end of each title highlight to match the corresponding montage scene.
const timedChapterHighlights = [
    {
        link: document.querySelector('.chapter-navigation a[href="#light"]'),
        start: 5,
        end: 9
    },
    {
        link: document.querySelector('.chapter-navigation a[href="#shadow"]'),
        start: 19.5,
        end: 23.5,
        accentClass: "is-shadow-highlighted"
    },
    {
        link: document.querySelector('.chapter-navigation a[href="#blood"]'),
        start: 47,
        end: 51,
        accentClass: "is-blood-highlighted"
    }
];
let introFinished = false;

// Match the chapter navigation highlight to the current montage scene.
function updateTimedChapterHighlights() {
    let sequenceChapter = null;
    const currentTime = introVideo.currentTime;
    const sequenceStart = timedChapterHighlights[0].start;
    // Keep the chapter sequence active for one second after the last highlight.
    const sequenceEnd = timedChapterHighlights[timedChapterHighlights.length - 1].end + 1;
    // Show every title while the montage is paused, as before playback and after the end.
    const playing = !introVideo.paused && !introVideo.ended;
    const sequenceIsActive = playing &&
        currentTime >= sequenceStart && currentTime < sequenceEnd;
    const wasInSequence = siteHeader?.classList.contains("is-video-chapter-focus");

    for (const highlight of timedChapterHighlights) {
        const isActive = playing && currentTime >= highlight.start &&
            currentTime < highlight.end;

        // Retain the most recently introduced chapter between its highlight and the next scene.
        if (currentTime >= highlight.start) {
            sequenceChapter = highlight;
        }

        highlight.link?.classList.toggle(
            "is-video-highlighted",
            isActive
        );
        if (highlight.accentClass) {
            highlight.link?.classList.toggle(highlight.accentClass, isActive);
        }
        highlight.link?.classList.toggle(
            "is-video-sequence-current",
            sequenceIsActive && sequenceChapter === highlight
        );
    }

    siteHeader?.classList.toggle("is-video-chapter-focus", sequenceIsActive);

    if (sequenceIsActive) {
        siteHeader?.classList.remove("is-video-sequence-restoring");
    // Commit the restoration styles before removing them so the header can transition back.
    } else if (wasInSequence) {
        siteHeader?.classList.add("is-video-sequence-restoring");
        requestAnimationFrame(function () {
            requestAnimationFrame(function () {
                if (!siteHeader?.classList.contains("is-video-chapter-focus")) {
                    siteHeader?.classList.remove("is-video-sequence-restoring");
                }
            });
        });
    }
}

// Expose the next playback action and show the matching icon.
function updatePlaybackControl() {
    const playing = !introVideo.paused && !introVideo.ended && !introVideo.error;
    const labels = getControlLabels();
    const label = playing ? labels.pause : labels.play;

    playbackButton.toggleAttribute("data-playing", playing);
    playbackButton.setAttribute("aria-label", label);
    playbackButton.title = label;
}

// Describe the video before announcing the music credit.
function announceMusicCredit() {
    if (!introVideo.muted && !introVideo.paused) {
        const labels = getControlLabels();
        musicStatus.textContent = labels.videoDescription + " " + labels.music;
    }
}

// Keep the icon and accessibility state aligned with the video's sound state.
function updateAudioControl() {
    const soundOn = !introVideo.muted;

    audioButton.setAttribute("aria-pressed", String(soundOn));
    const labels = getControlLabels();
    audioButton.setAttribute("aria-label", labels.sound);
    audioButton.title = soundOn ? labels.soundOff : labels.soundOn;
    if (!soundOn) {
        musicStatus.textContent = "";
    }
}

// Restore the muted state and report a playback failure.
function reportPlaybackFailure() {
    introVideo.muted = true;
    updateAudioControl();
    updatePlaybackControl();

    audioStatus.textContent =
        getControlLabels().videoError;
}

// Request autoplay with sound enabled.
async function startIntroVideo() {
    // Report a source failure that occurred before initialization.
    if (
        introVideo.error ||
        introVideo.networkState === introVideo.NETWORK_NO_SOURCE
    ) {
        reportPlaybackFailure();
        return;
    }

    try {
        await introVideo.play();
    } catch (error) {
        // A manual pause can interrupt a pending autoplay request.
        if (error.name === "AbortError") {
            return;
        }

        // Wait for the Play button when automatic playback with sound is blocked.
        if (error.name === "NotAllowedError") {
            introVideo.muted = true;
            updateAudioControl();
            return;
        }

        reportPlaybackFailure();
    }
}

// Toggle sound independently of playback.
audioButton.addEventListener("click", function () {
    // Stop if the browser has already reported an unavailable source.
    if (
        introVideo.error ||
        introVideo.networkState === introVideo.NETWORK_NO_SOURCE
    ) {
        reportPlaybackFailure();
        return;
    }

    if (introVideo.muted && Number(volumeControl.value) === 0) {
        volumeControl.value = "100";
        introVideo.volume = 1;
    }
    introVideo.muted = !introVideo.muted;
    announceMusicCredit();
});

// Set playback volume directly and mute when the range reaches zero.
volumeControl.addEventListener("input", function () {
    const volume = Number(volumeControl.value) / 100;
    introVideo.volume = volume;
    introVideo.muted = volume === 0;
    announceMusicCredit();
});

// Pause or resume playback through the native button's click event.
playbackButton.addEventListener("click", async function () {
    if (!introVideo.paused && !introVideo.ended) {
        introVideo.pause();
        return;
    }

    audioStatus.textContent = "";

    // Replay from the beginning even if the ending handler has already sought to the held frame.
    if (introFinished || introVideo.ended) {
        introVideo.currentTime = 0;
        introFinished = false;
    }

    // Keep playback silent when the visitor selected zero volume.
    introVideo.muted = Number(volumeControl.value) === 0;

    try {
        await introVideo.play();
        announceMusicCredit();
    } catch (error) {
        if (error.name !== "AbortError") {
            reportPlaybackFailure();
        }
    }
});

// Handle failures reported directly by the video or its source.
introVideo.addEventListener("error", reportPlaybackFailure);
introVideo.querySelector("source").addEventListener(
    "error",
    reportPlaybackFailure
);

// Update the control whenever the video's sound state changes.
introVideo.addEventListener("volumechange", updateAudioControl);
// Restore or resume the title sequence whenever playback pauses or starts.
introVideo.addEventListener("play", function () {
    updatePlaybackControl();
    updateTimedChapterHighlights();
});
introVideo.addEventListener("pause", function () {
    updatePlaybackControl();
    updateTimedChapterHighlights();
});
// Mark the montage as finished, hold its last frame and restore the titles.
introVideo.addEventListener("ended", function () {
    introFinished = true;
    musicStatus.textContent = "";

    // Hold on Judith's final close-up, just before the fade to black.
    if (Number.isFinite(introVideo.duration)) {
        introVideo.currentTime = Math.max(0, introVideo.duration - 2);
    }

    updateTimedChapterHighlights();
    updatePlaybackControl();
});
// Keep the chapter highlights in step with the playback position, also after seeking.
introVideo.addEventListener("timeupdate", updateTimedChapterHighlights);
introVideo.addEventListener("seeked", updateTimedChapterHighlights);

// Refresh accessible labels without changing playback or sound settings.
document.addEventListener("sitecontrolslanguagechange", function () {
    const labels = getControlLabels();
    const languageTag = document.getElementById("language-toggle").lang;
    document.querySelector(".video-toolbar").lang = languageTag;
    volumeControl.setAttribute("aria-label", labels.volume);
    volumeControl.title = labels.volume;
    introVideo.lang = languageTag;
    introVideo.setAttribute("aria-label", labels.video);
    videoDescription.lang = languageTag;
    videoDescription.textContent = labels.videoDescription;
    musicStatus.lang = languageTag;
    updateAudioControl();
    updatePlaybackControl();
    if (audioStatus.textContent) audioStatus.textContent = labels.videoError;
    if (musicStatus.textContent) {
        musicStatus.textContent = labels.videoDescription + " " + labels.music;
    }
});

// Set the sound level before any playback starts.
introVideo.volume = Number(volumeControl.value) / 100;

// Show the controls after their initial state and event handlers are ready.
updateAudioControl();
updatePlaybackControl();
volumeControl.setAttribute("aria-label", getControlLabels().volume);
volumeControl.title = getControlLabels().volume;
audioButton.hidden = false;
playbackButton.hidden = false;
volumeControl.hidden = false;

// Request playback after the sound controls are ready.
startIntroVideo();

