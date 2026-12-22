# Rill — Anna Game Jam submission draft

## Pitch
Turn little canals. Water every flower. Seven quiet puzzles, no rush.

## What it does
Rill is a complete seven-level water-routing game. Rotate tiles to connect a spring to every canal, all three flowers and the pond without leaving any open ends. Play with a mouse, touch, or keyboard. Undo, restart, optional one-tile hints and best-leaf progress make it approachable and replayable. Every garden and the full core loop are free; there are no API keys, model calls, ads or credit gates.

## Links and assets
- Live original six-garden build: https://sopx08.github.io/rill/
- Prepared seven-garden revision: this branch; run locally with npm start. Not deployed or uploaded to Anna.
- Code: https://github.com/SopX08/rill
- Fresh garden screenshot: https://sopx08.github.io/rill/rill-first-garden.jpg
- Completed third garden screenshot (with hints): https://sopx08.github.io/rill/rill-completed-garden.jpg
- Logo: https://sopx08.github.io/rill/icon.svg
- Privacy: https://sopx08.github.io/rill/privacy.html

## How it works and checks
Dependency-free HTML, CSS, JavaScript modules and SVG. The engine traverses reciprocal tile connections from the spring, marks wet tiles and flowers, counts leaks and requires the entire canal network to connect before winning. Six passing Node tests cover all seven solution fixtures, unsolved starts, hint termination, disconnected flow, leaks, rotation invariance and invalid levels. Browser checks verified undo, keyboard rotation, a first-level no-hint win, hint-assisted wins and saved progress after reload. Anna’s official CLI strict validator passed the static-UI package. The original six-garden build was played in Anna before its review submission. Anna-host runtime testing of this revision remains pending.

## Attribution and limits
OpenAI ChatGPT/Codex generated the implementation, design, level fixtures, documentation, tests and draft submission on Sophia Xu’s behalf. No personal implementation, attendance or playtesting by Sophia is claimed. No third-party template, game code, graphics or fonts were reused. The project is MIT-licensed. It is a small abstract puzzle, not a simulation of real water systems; it makes no real-world water-saving claims. Progress is browser-local rather than a cloud save.

## Current status
Prepared seven-garden revision only; no deployment or Anna upload of this revision. The original v1.0.0 review submission and Luma registration were confirmed December 19. On December 22 the dashboard required sign-in, so publication and final competition eligibility remain unverified. Do not withdraw, replace or restart the original review merely to publish this branch.
