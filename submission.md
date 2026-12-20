# Rill — Anna Game Jam submission draft

## Pitch
Turn little canals. Water every flower. Six quiet puzzles, no rush.

## What it does
Rill is a complete six-level water-routing game. Rotate tiles to connect a spring to every canal, all three flowers and the pond without leaving any open ends. Play with a mouse, touch, or keyboard. Undo, restart, optional one-tile hints and best-leaf progress make it approachable and replayable. Every garden and the full core loop are free; there are no API keys, model calls, ads or credit gates.

## Links and assets
- Play: https://sopx08.github.io/rill/
- Code: https://github.com/SopX08/rill
- Fresh garden screenshot: https://sopx08.github.io/rill/rill-first-garden.jpg
- Completed third garden screenshot (with hints): https://sopx08.github.io/rill/rill-completed-garden.jpg
- Logo: https://sopx08.github.io/rill/icon.svg
- Privacy: https://sopx08.github.io/rill/privacy.html

## How it works and checks
Dependency-free HTML, CSS, JavaScript modules and SVG. The engine traverses reciprocal tile connections from the spring, marks wet tiles and flowers, counts leaks and requires the entire canal network to connect before winning. Five passing Node tests cover all six solution fixtures, unsolved starts, hint termination, disconnected flow, leaks, rotation invariance and invalid levels. Browser checks verified undo, keyboard rotation, a first-level no-hint win, hint-assisted wins and saved progress after reload. Anna’s official CLI strict validator passed the static-UI package. Anna-host runtime testing and review remain separate, pending steps.

## Attribution and limits
OpenAI ChatGPT/Codex generated the implementation, design, level fixtures, documentation, tests and draft submission on Sophia Xu’s behalf. No personal implementation, attendance or playtesting by Sophia is claimed. No third-party template, game code, graphics or fonts were reused. The project is MIT-licensed. It is a small abstract puzzle, not a simulation of real water systems; it makes no real-world water-saving claims. Progress is browser-local rather than a cloud save.

## Current status
Source committed and standalone preview deployed. This draft and the GitHub repository do not establish Anna account activation, Luma registration, submission for Anna review, publication on Anna or competition acceptance. Those must be verified separately before reporting entry.
