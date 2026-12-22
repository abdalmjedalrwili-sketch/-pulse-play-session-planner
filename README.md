# Pulse — Play Session Planner

[![CI](https://github.com/abdalmjedalrwili-sketch/-pulse-play-session-planner/actions/workflows/ci.yml/badge.svg)](https://github.com/abdalmjedalrwili-sketch/-pulse-play-session-planner/actions/workflows/ci.yml) [![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)

**Plan a better gaming session.** Pulse is a free, local-first planner that turns your available play time into a practical schedule with a warm-up, focused play, optional break, and wrap-up.

**[Open the live app](https://abdalmjedalrwili-sketch.github.io/-pulse-play-session-planner/)** · **[Report a bug](https://github.com/abdalmjedalrwili-sketch/-pulse-play-session-planner/issues/new?template=bug_report.md)** · **[Request a feature](https://github.com/abdalmjedalrwili-sketch/-pulse-play-session-planner/issues/new?template=feature_request.md)**

> Independent community project. Pulse is not affiliated with or endorsed by Sony Interactive Entertainment or PlayStation.

## What you can do

- **Build a session plan:** choose a session length from 15 minutes to 6 hours and a goal: balanced, progress, co-op, or relaxed.
- **Save locally:** keep up to 20 plans in the current browser on the current device.
- **Load and delete:** revisit saved plans or remove ones you no longer need.
- **Export and import:** download a plan as JSON, then import and validate that file on another device.
- **Get planning prompts:** use the built-in rule-based helper for general session, co-op, break, and spoiler-conscious planning tips.

The helper is **not an AI model** and does not connect to a game database. It cannot verify game facts, builds, walkthroughs, or story details.

## Try it

Visit **[Pulse on GitHub Pages](https://abdalmjedalrwili-sketch.github.io/-pulse-play-session-planner/)**. No account or installation is required.

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
git clone https://github.com/abdalmjedalrwili-sketch/-pulse-play-session-planner.git
cd -pulse-play-session-planner
npm install
npm run dev
```

Vite prints a local development URL in the terminal.

## Verify changes

```bash
npm test
npm run build
# or run both:
npm run check
```

GitHub Actions runs the test suite and production build on pushes to `main` and pull requests targeting `main`.

## Privacy and data

- No account is required.
- Pulse does not send saved plans to a project backend.
- Saved plans are stored in this browser's local storage and remain on this device/browser.
- Clearing site data removes local plans. Export JSON first if you want a portable backup.
- Imported JSON is validated before it is displayed. Importing a file does not upload it.

## Project structure

```text
src/
  companion.js       # Plan generation, import validation, helper replies
  main.js            # Browser UI, local saves, import and JSON export
  style.css          # Application styles
tests/
  companion.test.js  # Unit tests for planning and import validation
.github/
  workflows/ci.yml   # Automated test and build checks
```

## Contributing

Contributions are welcome, including bug reports, documentation improvements, accessibility fixes, and tested features. Start with [CONTRIBUTING.md](CONTRIBUTING.md), browse [open issues](https://github.com/abdalmjedalrwili-sketch/-pulse-play-session-planner/issues), or open a new issue using the links above.

For a useful bug report, include reproduction steps, expected behaviour, actual behaviour, and browser/device details. Pull requests should explain the change and include tests for planning logic where appropriate. Please keep changes focused and avoid adding dependencies without a clear reason.

## Roadmap

- [ ] Custom editable session steps
- [ ] Accessible keyboard and screen-reader improvements
- [ ] More planning templates, backed by tests
- [ ] Optional printable session summaries

Roadmap items are proposals, not completed features. Suggestions and constructive feedback are welcome through GitHub Issues.

## License

Apache License 2.0. See [LICENSE](LICENSE).
