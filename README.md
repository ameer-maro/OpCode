# Opcode — Coding World

An animated programming playground with a JavaScript runner, sandboxed HTML preview, twelve language starters, compiler walkthrough, language filters, and Upcode research.

## Run locally

Requires Node.js 18 or newer. No package installation is needed.

```sh
npm start
```

Open http://localhost:3000. Use `PORT=3001 npm start` to select a different port.

## Deploy

This is a static site. Publish `index.html`, `style.css`, `app.js`, `enhancements.css`, `enhancements.js`, and `layout.css` together through any static hosting provider. Hosting these files does not require the local preview server.

## Features

- Sticky section navigation with scroll progress and current-section highlights.
- Animated code wallpaper, orbiting symbols, language cards, and scroll reveals.
- Language search and Web, Systems, and Data & scripting filters.
- JavaScript execution in a worker with a two-second timeout; isolated HTML preview.
- Source/HTML downloads and browser-local project saves.
- Compiler walkthrough with distinct Fibonacci, dead-code, and loop presets.
- Upcode searches Stack Overflow and links directly to results.
- Three themes, motion controls, and reduced-motion support.

Native languages are editable/exportable examples, not executed here. Compiler stages are educational illustrations. Projects are stored only in the current browser. Neon cloud storage is not connected; the connected organization rejected provisioning. Research requires access to the Stack Exchange API.

Run `npm run check` to check JavaScript syntax.

### Accounts and practice

Use **Guest · Sign in** to create a Neon Auth account or continue without one. Drafts remain on this device; signing in does not upload projects. The anonymous corner button opens source-linked research.

**Test yourself** contains five coding questions with a score and explanations. **Compiler → Run & Output** executes the editable JavaScript example in a worker with a two-second time limit. Save its output as a text file. Studio previews can also be downloaded as HTML.

Run `npm run build:auth` after editing `auth.js`, then `npm run check`. `npm start` serves the static interface locally; `/api/research` requires Vercel and `DATABASE_URL`.
