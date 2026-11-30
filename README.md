# Samajh

**Helping you express what you mean.**

Samajh is a voice-first communication assistant designed for people with speech difficulties, including people affected by Parkinson's disease, stroke, or cerebral palsy. The goal is to let someone speak in their own way, confirm the intended meaning, and have a clear sentence spoken aloud.

> **Prototype status:** this repository contains the Stage 2 frontend.
> Live microphone capture and a live transcript now work in browsers that support the
> Web Speech API. Dysarthric speech support, phrase matching, and personalization
> have **not** been implemented yet. The suggestions on screen are fixed demonstration content.

---

## What currently works

- Calm, accessible, mobile-first interface with large touch targets.
- Language selector for **English**, **Telugu**, and **Hindi**; the interface copy updates immediately.
- Two clearly separated input modes, shown in a switch above the microphone:
  - **Live microphone** — real browser speech recognition.
  - **Demo mode** — a simulation that never uses the microphone.
- **Live microphone input** using `SpeechRecognition` / `webkitSpeechRecognition`:
  - the browser asks for microphone permission the first time the microphone is pressed;
  - the button switches to a **listening** state with a pulsing indicator;
  - interim words appear while speaking, and final words are kept in the transcript;
  - pressing the button again stops listening and finishes the transcript.
- Recognition language follows the language selector (`en-IN`, `te-IN`, `hi-IN`).
- Understandable messages for permission denied, no speech, unsupported browser,
  network/recognition failure, missing microphone, and unsupported language.
- If the browser has no Web Speech API, the app automatically starts in demo mode,
  shows a short note, disables the live option, and keeps every other feature working.
- Three clickable demonstration suggestion cards, explicitly labelled **Demo suggestions**.
- Confirmed message area that appears after a suggestion is selected.
- Browser text-to-speech for the confirmed sentence, using `speechSynthesis` where available.
- A **Speak again** button for the confirmed sentence.
- **None of these** reveals the category section.
- Six clickable categories: Water, Food, Help, Health, Family, and Daily needs.
- Graceful fallback if browser speech synthesis is unavailable: the confirmed sentence stays on screen.

The application **never speaks recognized speech automatically and never confirms a suggestion by itself**. Audio starts only after the person explicitly selects a suggestion (or presses "Speak again" for an already confirmed sentence). The transcript is display-only.

---

## Technology stack

| Part | Technology |
| --- | --- |
| Frontend | HTML, CSS, vanilla JavaScript |
| Server | Nginx (`nginx:alpine`) |
| Container | Docker and Docker Compose |
| Speech output | Browser `speechSynthesis` API |
| Speech input | Browser Web Speech API (`SpeechRecognition` / `webkitSpeechRecognition`) |
| Backend / database | None in this stage |
| External APIs | None |
| API keys | None |

There is no build step, package manager, frontend framework, or backend.

### Browser support for live recognition

Live recognition depends on the Web Speech API, which is currently supplied by
Chromium-based browsers. **Chrome and Edge** are the tested browsers. In Chrome, the
recognized audio is typically processed by the browser vendor's online speech service,
so live recognition needs a working internet connection and is **not an offline feature**.
Firefox and some other browsers do not expose this API; there the app falls back to demo
mode automatically.

---

## Project structure

```text
samajh/
├── Dockerfile
├── docker-compose.yml
├── .env.example
├── README.md
└── src/
    ├── index.html   # Page structure, mode switch and demonstration content
    ├── style.css    # Responsive visual design and accessibility styles
    └── app.js       # Language, modes, recognition, transcript, categories and browser TTS
```

---

## Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) with Docker Compose enabled.
- A modern browser such as Chrome, Edge, Firefox, or Safari.
- No Node.js, Python, npm, or API account is required.

Check that Docker is installed:

```bash
docker --version
docker compose version
```

---

## Start the application

From the project root (the folder containing `docker-compose.yml`):

```bash
docker compose up --build
```

Then open:

**http://localhost:3000**

To stop the application, press `Ctrl+C` in the terminal, or run:

```bash
docker compose down
```

Because the static files are copied into the image, rebuild after editing the source:

```bash
docker compose up --build
```

### Environment file

`.env.example` documents the (currently empty) environment configuration. This stage needs **no API keys or credentials**, so you do not need to copy or edit it. It is included as a safe template for future stages.

### Testing without Docker

The site is plain HTML/CSS/JS. If Docker is unavailable, you can open `src/index.html` directly in a browser to review the interface and interactions. Serving it through any static file server also works. The official supported way to run the project is Docker Compose.

### Manually testing live recognition in Chrome

1. Start the app and open **http://localhost:3000** in Chrome or Edge.
   Microphone access requires a secure context; `localhost` counts as secure, so no HTTPS setup is needed.
2. Confirm the voice panel shows **Live** and the **Live microphone** option is selected.
3. Press the large microphone button. Chrome should ask for microphone permission — choose **Allow**.
4. Say a sentence in the selected language. Interim words should appear while you speak,
   and the final text should remain in the **What we heard** box.
5. Press the microphone again. Listening stops, the transcript stays visible, and the status
   message confirms that nothing was spoken or confirmed automatically.
6. Switch the language selector and repeat: the recognition language should follow
   (`en-IN`, `te-IN`, or `hi-IN`). Switching language stops any active session.
7. Test the error paths:
   - block microphone permission in Chrome's site settings and press the microphone again;
   - press start and stay silent until the browser stops;
   - try with the network disconnected.
   Each case should show a clear message, and the microphone should be usable again afterwards.
8. Choose **Demo mode** and press the microphone. The button simulates recording, but no
   permission prompt appears and no transcript is created.
9. Select one of the demo suggestions. Only then should the message be confirmed and
   read aloud.
10. For an unsupported-browser check, open the page in Firefox: the app should start in
    demo mode, show the unsupported note, and keep suggestions, categories, and speech
    output working.

---

## Current limitations

- **Recognition accuracy is not guaranteed.** The browser's speech service may mishear, especially
  for atypical or unclear speech. No dysarthric speech support has been implemented, and no
  accuracy figures are claimed.
- **Live recognition is not offline.** In Chrome the audio is generally sent to the browser
  vendor's speech service, so it needs a connection and depends on that service.
- **Browser-dependent behaviour.** Support, available recognition languages, and permission
  prompts vary. Firefox is not expected to support live recognition.
- **No phrase matching or personal phrase bank.** The three suggestions are fixed examples,
  not results generated from the transcript.
- **No personalization or saved data.** Everything resets when the page reloads.
- **No backend or database.**
- **Category buttons only record a selection.** They do not show a phrase list yet.
- **Voice availability varies by browser and operating system.** A Telugu or Hindi voice may not be installed; the sentence is always shown on screen regardless.
- **Not yet tested with assistive technology or real users.** It is an early prototype, not a medical or clinical product.

---

## Planned development stages

1. ~~Frontend foundation~~ — layout, language selector, demo states, confirmation flow, categories, and browser TTS. **Done.**
2. ~~Speech capture and recognition~~ — request microphone access, capture speech, and show a real transcript using browser capabilities. **Done for browsers with Web Speech API support.**
3. **Personal phrase bank and matching** *(next)* — store a user's own phrases (for example in `localStorage`) and suggest up to three matches from the transcript.
4. **Dysarthric speech support and personalization** — improve matching for unclear speech, learn frequently used phrases, and support confirmation with minimal effort.
5. **Accessibility and user testing** — test with target users, screen readers, switch access, and different devices; refine touch targets and language/voice behaviour.
6. **Production hardening** — security headers, caching, logging decisions, and deployment.

Future stages must preserve the core safety rule: **Samajh displays suggestions, but only speaks what the person confirms.**

---

## A note on accessibility

The interface uses:

- large primary controls (the microphone is 170px; other main buttons are at least 64px tall);
- visible focus styles and keyboard-operable buttons;
- semantic headings, labels, and live regions for status updates;
- strong text contrast and a reduced-motion preference;
- plain language and clear demo labelling.

If you find an accessibility problem, please note it before adding new features.
