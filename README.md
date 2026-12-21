# Pulse — Play Session Planner

Pulse is a free, local-first gaming session planner. It helps players split available time into a warm-up, focused play, breaks, and a wrap-up.

**Independent community project. Not affiliated with or endorsed by Sony Interactive Entertainment or PlayStation.**

## Features

- Generate a schedule from 15 minutes to 6 hours.
- Choose a goal: balanced, progress, co-op, or relaxed.
- Save up to 20 plans in the current browser on the current device.
- Load and delete saved plans.
- Export a plan as JSON.
- Use a small rule-based helper for general planning tips.

The helper is **not an AI model** and does not have a game database. It does not verify game facts, builds, walkthroughs, or story details.

## Privacy

Pulse does not require an account or send plans to a project backend. Saved plans use this browser's local storage. Clearing site data or using another browser/device will not carry saved plans over. Export JSON if you want a portable backup.

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
git clone https://github.com/abdalmjedalrwili-sketch/-pulse-play-session-planner.git
cd -pulse-play-session-planner
npm install
npm run dev
```

## Verify

```bash
npm test
npm run build
```

## Project structure

```text
src/
  companion.js       # Planning logic and helper responses
  main.js            # Browser UI, local saves, and JSON export
  style.css          # Application styles
tests/
  companion.test.js  # Unit tests
.github/
  workflows/ci.yml   # Automated checks on pushes and pull requests
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Please report reproducible bugs and include steps, expected behaviour, actual behaviour, and environment details. Add tests for changes to planning logic.

## Roadmap

- [ ] Import a previously exported plan
- [ ] Custom editable session steps
- [ ] Accessible keyboard and screen-reader improvements
- [ ] More planning templates, backed by tests

Roadmap items are planned ideas, not completed features.

## License

Apache License 2.0. See [LICENSE](LICENSE).
