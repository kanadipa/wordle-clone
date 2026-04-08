# Wordle Clone — Frontend Challenge

A full-stack frontend challenge combining a DOM-parsing CTF (Capture the Flag) with a React implementation of a Wordle-style word game.

## Live Demo

[StackBlitz →](https://stackblitz.com/edit/vitejs-vite-jjmtbxxx?file=README.md)

---

## Challenge Overview

### Part 1 — Capture the Flag

A hidden URL is encoded in a remote HTML page's DOM tree using a specific structural pattern across `<section>`, `<article>`, `<div>`, and `<b>` elements. Each valid node's `value` attribute contributes one character of the URL.

The extraction logic required:

- Traversing the full DOM tree in order
- Matching a four-level nesting pattern with wildcard attribute values (e.g., `data-id="92*"`, `data-class="*45"`)
- Ignoring irrelevant sibling and child nodes between valid matches
- Concatenating matched characters to form a valid URL resolving to a secret English word

**Script used (browser console):**

```js
// Run in the browser console on the target page
const selector = 'section[data-id^="92"] article[data-class$="45"] div[data-tag*="78"] b.ref';

// 2. Extract and join the values
const hiddenURL = [...document.querySelectorAll(selector)]
  .map(b => b.getAttribute('value'))
  .join('');

console.log(hiddenURL);
```

### Part 2 — React Wordle

A simplified Wordle implementation built with React and no external libraries. The secret word is fetched from the URL discovered in Part 1.

**Game rules:**

- 5 guesses, 5-letter words
- Green = correct letter, correct position
- Yellow = correct letter, wrong position
- Red = letter not in the word
- Win/loss state handled after each guess

---

## Tech Stack

- **React 18** with hooks (`useState`, `useEffect`)
- **TypeScript**
- **Vite**
- Native `fetch` API for the secret word request

---

## Getting Started

```bash
npm install
npm start
```

Then click the **refresh icon** in the preview panel to load the app.

---

## Project Structure

```
src/
├── App.tsx        # Game logic and UI
├── App.css        # Global styles and CSS variables
└── flag           # CTF answer
```

---

## Key Implementation Notes

- Secret word loaded asynchronously on mount with a loading state
- Letter status computed per-guess, tracking exact and partial matches independently
- Input is disabled on win or after 5 guesses
- No external state management or UI libraries — React APIs only
