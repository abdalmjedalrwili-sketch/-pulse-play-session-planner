# Pulse — Play Session Planner

Pulse is a small, local-first planning companion for people who play games on PlayStation and other platforms. It helps players turn a vague idea for a gaming night into a practical session plan, with a lightweight built-in helper for common planning questions.

**Pulse is an independent community project. It is not affiliated with, endorsed by, or sponsored by Sony Interactive Entertainment or PlayStation.**

## What it does

- **Build a session plan:** choose a session length and goal to get a suggested warm-up, main activity, break, and wrap-up.
- **Get quick planning tips:** ask the built-in helper about session planning, co-op nights, breaks, or spoiler-conscious play.
- **Works in your browser:** no account, API key, backend, or external AI service is required.
- **Privacy-friendly by design:** the app does not send chat messages or plans to a server. The current version keeps interaction in the page and does not use analytics.

> Pulse is a planning utility, not an AI chatbot. Its responses are rule-based suggestions and should be treated as starting points you can edit.

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
git clone https://github.com/abdalmjedalrwili-sketch/Test.git
cd Test
npm install
npm run dev
```

Open the local URL printed by Vite.

## Verify the project

```bash
npm test
npm run build
```

## Project structure

```text
src/
  companion.js       # Pure planning and suggestion logic
  main.js            # Browser UI behaviour
  style.css          # Application styles
tests/
  companion.test.js  # Node.js built-in test suite
.github/
  workflows/ci.yml   # Automated test and production-build checks
```

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request. Bug reports should include reproduction steps, expected behaviour, actual behaviour, and browser/Node versions where relevant.

Please keep changes focused, document user-visible behaviour, and add or update tests when changing the planning logic.

## Roadmap

- [ ] Editable saved session templates
- [ ] Optional game backlog with local-only storage
- [ ] More accessible keyboard and screen-reader flows
- [ ] Additional tested planning templates

Roadmap items are proposals, not promises. Check the issue tracker for current work.

## License

Pulse is released under the MIT License. See [LICENSE](LICENSE).

## Maintainer

This repository is maintained by its owner. The project is actively being developed; contributions and constructive feedback are welcome.
