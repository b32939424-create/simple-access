# SIMPLE ACCESS — WAICY 2026

A lightweight, accessible task-guidance web app built with plain HTML, CSS, and JavaScript.

## Run on Windows
1. Extract the ZIP file.
2. Open the extracted `SIMPLE_ACCESS_WAICY_2026_REBUILT` folder in VS Code.
3. Make sure Node.js 18 or newer is installed.
4. Open Terminal in VS Code.
5. Run `npm start`.
6. Open `http://localhost:3000` in your browser.

No `npm install` is needed.

## Test
Run `npm test` in the project folder.

## What works in this version
- Arabic and English interface.
- Responsive layout for desktop and mobile.
- High-contrast and larger-text controls.
- Local task guides for email, downloads, video meetings, and appointments.
- General step-by-step guide for other task descriptions.
- Three explanation levels.
- Step completion and progress tracking.
- Save, reopen, and delete plans using browser local storage.
- Print a plan.
- A local question helper that can explain a numbered step.

## Important AI note
This build does **not** claim to use a live AI model. It uses a local rule-based guidance engine. To add a real AI model, a secure server-side integration must be configured. Never place an API key in `public/app.js` or any browser-visible file.

## Files
- `server.js` — small local static-file server.
- `public/index.html` — page structure.
- `public/styles.css` — complete visual design and responsive styles.
- `public/app.js` — interactions and local guidance logic.
- `tests/smoke-test.js` — basic project checks.
