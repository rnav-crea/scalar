# Samajh

**Helping you express what you mean.**

Samajh is a personalized, voice-first communication assistant prototype for people whose speech may be difficult for others to understand. It converts browser speech-recognition transcripts into possible phrases from a personal phrase bank. The person chooses the intended phrase; only that confirmed phrase is spoken.

> **Safety principle:** Samajh never automatically decides what a person meant or speaks an unconfirmed suggestion. Matching scores are internal ranking values, not confidence or accuracy measurements.

## Current implementation

### Voice input and demo mode
- Large microphone control with start/stop behaviour.
- Browser Web Speech API recognition where supported.
- Interim and final transcript display.
- English (`en-IN`), Telugu (`te-IN`) and Hindi (`hi-IN`) recognition locale selection.
- Recognition status and handling for permission, no-speech, network, missing microphone, unsupported browser and language errors.
- Unsupported browsers fall back to clearly labelled Demo mode.
- Demo mode uses a sample transcript and does not access the microphone.

### Personal phrase bank
- 21 starter phrases across Water, Food, Help, Health, Family and Daily Needs.
- English, Telugu and Hindi phrase translations.
- Alternative words/aliases.
- Add, edit, delete, search and category filtering.
- Browser `localStorage` persistence with validation and graceful storage-error handling.
- An emergency/help phrase is included in the Help category.

### Phrase matching
- Independent matching engine in `src/matcher.js`.
- Unicode-aware normalization and tokenization.
- Matching against all three phrase translations and aliases.
- Partial-word matching, language-aware ranking and resistance to common-word false positives.
- Up to three suggestions, deterministic ordering, empty-input and no-match handling.
- Demo and live transcripts use the same matching path.

### Personalization and learning (Stage 3.4)
- A transcript-to-phrase association is stored only after the user selects that phrase from the current transcript's suggestions.
- Repeated confirmations increase the association count.
- Similar future transcripts can receive a small, capped ranking bonus.
- Stronger conflicting lexical matches are protected from being overridden by learning.
- Learning history is stored locally in this browser and is capped at 100 records.
- **Clear learning history** removes learned associations without deleting the phrase bank.
- Learning never confirms or speaks a phrase automatically.

### Confirmation and speech output
- Suggestion cards are selectable; selection is the explicit confirmation action.
- Text-to-speech uses the browser's `speechSynthesis` voices when available.
- English, Telugu and Hindi output depends on voices installed on the device.
- Speak Again repeats the last confirmed phrase.
- Active recognition/speech is cancelled where needed to avoid microphone and TTS overlap.

### Accessibility and responsive design
- Semantic headings, labels, buttons and form controls.
- Keyboard-operable controls and visible focus styles.
- Live regions for transcript, recognition status, confirmation, category and form feedback.
- High-contrast controls, large touch targets and responsive layouts.
- Reduced-motion preference is respected.

These are implementation-level accessibility measures, not a substitute for testing with screen readers, switch access, or people with speech and motor disabilities.

## Technology

| Area | Technology |
| --- | --- |
| Frontend | HTML, CSS, vanilla JavaScript |
| Speech recognition | Browser Web Speech API |
| Speech output | Browser SpeechSynthesis API |
| Matching | Local JavaScript matcher (`src/matcher.js`) |
| Personalization | Local JavaScript module (`src/learning.js`) |
| Persistence | Browser `localStorage` |
| Static serving | Nginx |
| Container | Docker and Docker Compose |
| Backend / external API | None required |

There is no build step, package manager, paid API key, backend server or external AI API in this prototype. Browser speech recognition is browser-dependent and may use an online recognition service; it is not guaranteed to work offline and is not specifically trained for dysarthric speech.

## Project structure

```text
scalar-main/
├── Dockerfile
├── docker-compose.yml
├── .env.example
├── README.md
├── src/
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   ├── matcher.js
│   └── learning.js
└── tests/
    ├── matcher.test.js
    └── learning.test.js
```

## Run with Docker

Prerequisites: Docker Desktop (or Docker Engine) and Docker Compose.

```bash
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000). Stop with `Ctrl+C`, or run:

```bash
docker compose down
```

The container serves static frontend files through Nginx on port 80, mapped to host port 3000. Rebuild after changing source files:

```bash
docker compose up --build
```

## Run tests

The matcher and learning modules use Node's built-in test dependencies only; no npm install is needed.

```bash
node tests/matcher.test.js
node tests/learning.test.js
```

The matcher tests cover multilingual matching, aliases, partial matches, false-positive resistance, deterministic ranking and result limits. The learning tests cover recording confirmations, repeat counts, similar-transcript ranking, conflict protection and history validation/capping.

## Manual test checklist

1. Start the app in Chrome or Edge at `http://localhost:3000` and grant microphone permission.
2. Speak in English, Telugu and Hindi separately; check the interim and final transcript.
3. Stop recording and confirm that suggestions appear without any message being spoken.
4. Select a suggestion and verify that the selected phrase appears as the confirmed message and is spoken.
5. Press Speak Again and verify only the confirmed message repeats.
6. Switch to Demo mode; confirm the sample transcript is labelled as demo and no microphone prompt appears.
7. Select a suggestion from the demo transcript twice; verify learned history is saved and can affect a similar future match.
8. Use Clear learning history; verify the phrase bank remains intact.
9. Browse Help and verify the emergency phrase is available for explicit selection.
10. Add, edit, search, filter and delete a phrase; reload and verify phrase-bank persistence.
11. Test keyboard-only operation, visible focus, browser zoom, a mobile viewport and a screen reader.
12. Test blocked microphone permission, no speech, offline/network failure, unsupported recognition and unavailable speech-synthesis voice.
13. Run the automated matcher and learning tests above.

## Remaining work and limitations

- **Real-world speech testing (Stage 5) remains outstanding.** Test with suitable consented recordings and, where possible, feedback from people with speech difficulties. Public datasets such as TORGO require access and licensing checks. Test Telugu and Hindi separately and report limitations honestly.
- Ordinary browser speech recognition is not validated for dysarthric speech. The app does not guarantee recovery from badly recognized words or understand unrestricted conversational context.
- The phrase bank and learning history are local to one browser/device; there is no account or cross-device synchronization.
- Available recognition languages and TTS voices vary by browser, operating system and installed voices.
- Accessibility has not yet been validated with target users or assistive technology. Conduct usability sessions before claiming accessibility outcomes.
- GitHub branch protection, pull-request review and issue tracking are team/process tasks; they must be configured in the repository hosting service.
- Final submission readiness still requires a clean Docker setup test, a demonstration video, and a check against the official hackathon submission rules.

Samajh is an assistive communication prototype, not a medical device, diagnostic tool or speech therapy system.
