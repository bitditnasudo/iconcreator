# Icon Generator

Redraws any app icon — or draws a brand-new one from a text description — in the design language of a 1000+ icon reference collection (macOS/iOS-style squircles) using the Gemini image API, then masks it with the exact iOS 26 continuous-corner squircle.

**Live app:** https://icongenerator-one.vercel.app
**Repo:** https://github.com/bitditnasudo/iconcreator

## Usage

Open the app (or run it locally), paste your Gemini API key once (stored only in your browser, sent only to Google), then either pick a source icon, type a description, or both, and hit **Generate icon** (Ctrl/⌘+Enter from the description field).

- **Source icon only** — redrawn in the reference style, composition preserved.
- **Description only** — a new icon invented from your text, in the reference style.
- **Both** — the icon is redrawn with your description applied as extra direction.

Works on desktop and mobile. Download either the iOS-masked PNG (transparent squircle corners, 1024×1024) or Gemini's raw output.

- **Model**: `gemini-2.5-flash-image` (Nano Banana) by default, `gemini-3-pro-image-preview` selectable.
- **Corner radius**: defaults to 25.8% (iOS 26 mask). Adjustable; re-masks the last result instantly without a new API call.

## Local development

```
node server.js        # serves the app at http://localhost:3000
```

No dependencies needed to run. Locally, the API key is auto-loaded from `.env` (`GEMINI_API_KEY=...`). `launch.bat` / the `Icon Generator` shortcut starts the server and opens the browser.

## How it works

- Fully static app — the browser calls the Gemini API directly; there is no backend.
- Each generation sends 6 random reference icons from `public/refs/` (512px WebP, built from the original `REF/` folder via `npm run build:refs`) plus your source icon (if any) and a style-transfer prompt.
- The result is auto-cropped if Gemini added a backdrop, then masked client-side with a continuous-curvature squircle (figma-squircle algorithm, smoothing 0.6).

## Deploy

Pushes to `master` auto-deploy to Vercel. Manual deploy: `vercel --prod`.
