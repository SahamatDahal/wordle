# Sahamat's Wordle — CSE230 React Word Puzzle

Sahamat's Wordle is an original five-letter word puzzle built with React and Vite. Type with a physical keyboard or use the on-screen controls to solve the hidden word in six guesses.

## Requirements

- Node.js 20 or later
- npm

## Install and run

```bash
npm install
npm run dev
```

Open the local address shown by Vite (normally `http://localhost:5173`).

## Test and build

```bash
npm test
npm run lint
npm run build
```

The production files are created in `dist/` and are intentionally excluded from the submission archive.

## Project structure

- `src/App.jsx` — central game state and shared input handling
- `src/game.js` — pure two-pass score function, keyboard feedback priority, and word list
- `src/component/` — `GameBoard`, `Row`, `Tile`, and `Keyboard` reusable components
