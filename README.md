# Rill


A complete six-garden water-routing puzzle. Rotate canals to connect the spring, every canal, three flowers, and the pond without open ends. A small moment of calm, playable with a mouse, touch, or keyboard.


[Play Rill](https://sopx08.github.io/rill/)


## Screenshots


Real captures of the working browser game: a fresh first garden and a completed third garden using the optional hints.


![Fresh first garden](rill-first-garden.jpg)


![Completed third garden](rill-completed-garden.jpg)


## Run


Node.js 18+; no dependencies or API keys. Run `npm start`, then open http://localhost:4174. `PORT` changes the port. `npm test` checks the game engine. The browser files can also be served by any ordinary static HTTP host. Opening index.html as file:// will not load the JavaScript modules in some browsers.


## Play


- Click/tap a canal to rotate clockwise. Source and pond are fixed.
- Tab to canals; arrow keys move through the board. Enter/Space rotates; Shift+Space rotates backward.
- Water follows reciprocal connections from the source. Disconnected canals remain dry; every open end on the wet network is a leak.
- Win when every canal and all three flowers connect to the pond with zero leaks.
- Undo, restart, and a one-canal hint are always available. Any garden can be selected. No timer, payment, or credit gate.
- Finish without hints for three leaves, with 1–2 hints for two, otherwise one. Only best leaf counts persist in localStorage; a blocked or corrupt store is safely ignored.


## Technical approach


Each fixed level is a path embedded in a 5×5 board. Tile ports rotate in quarter-turns. A breadth-first traversal follows only reciprocal edges; it counts wet tiles, flowers, and unmatched ports. Winning requires connectivity, not merely reaching an outlet, so short routes cannot skip part of the puzzle. Hints align one tile against the known fixture solution; they do not pretend to be an AI system. Engine tests verify all six solutions, unsolved starts, hint termination, disconnected components, leaks, rotation invariance and invalid levels.


The UI uses semantic buttons, textual flow states, keyboard controls, visible focus and reduced-motion support. No backend, analytics, ads, external assets, remote fonts, or AI inference. System fonts supply the type. localStorage holds only six best leaf counts on this browser. It is not a cloud save. The game is an abstract puzzle, not a real hydrological simulation or evidence of real-world water savings.


## Anna package


Run `node pack.mjs` to create `bundle/`. `manifest.json` declares a schema-4 static UI with no Executas, browser permissions, or external origins. `app.json` contains the prepared listing. `anna-bridge.mjs` loads the documented SDK only inside an Anna window with its handshake parameters. Standalone play never contacts Anna. The original six-garden v1.0.0 was played in the Anna iframe and submitted for review on December 19, 2026; Luma registration was also confirmed. The publisher dashboard required sign-in at the December 22 status check, so current publication and final competition eligibility remain unverified. Do not treat the existence of this repository as confirmation of Anna approval.


## AI assistance and originality


Created in December 2026 for a prospective Anna Game Jam entry. OpenAI ChatGPT/Codex generated the code, visual design, level fixtures, documentation and tests on Sophia Xu's behalf. Submission materials will disclose this assistance. No prior project, game template, or third-party gameplay code was reused. Sophia's personal knowledge, playtesting, attendance or authorship of the implementation is not claimed. The app itself makes no AI calls. The Anna package and competition submission are separate steps; this repository alone does not establish acceptance or submission.

## Prepared revision — December 22

The [revision branch](https://github.com/SopX08/rill/tree/refinement/board-first-bonus-garden) opens directly on the board and adds a seventh garden with a three-way canal junction and capped flower branch. It includes three authentic browser screenshots and a regression test for interrupted branch flow. All six engine tests passed; the assistant solved the bonus garden in the local browser and checked undo and hint recovery.

The public game linked above remains the original six-garden version. The revision has not been merged into this branch, deployed to GitHub Pages or uploaded to Anna; the existing review candidate is preserved.

## License

MIT.
