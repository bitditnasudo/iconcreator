# Icon Generator

Redraws any app icon in the design language of the icons in `REF/` (macOS Big Sur–style squircles) using the Gemini image API.

## Setup

1. Paste your Gemini API key into `.env`:
   ```
   GEMINI_API_KEY=your-key-here
   ```
   (Alternatively, paste it into the key field in the UI — it's stored only in your browser's localStorage.)

2. Run the server (no dependencies to install):
   ```
   node server.js
   ```

3. Open http://localhost:3000

## How it works

- You drop / paste / browse an icon image (PNG, JPEG, or WebP).
- The server picks 6 random icons from `REF/` as style references.
- It sends the references + your icon + a style-transfer prompt to Gemini
  (`gemini-2.5-flash-image` by default, switchable to `gemini-3-pro-image-preview` in the UI).
- The generated 1024×1024 icon is shown next to the exact prompt and the references used, with a download button.
