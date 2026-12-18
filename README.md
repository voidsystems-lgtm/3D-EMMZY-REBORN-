# EMMZY REBORN — Phase 1 Foundation

A browser-first 3D game foundation using plain HTML, CSS and JavaScript ES modules. No Vite, React, npm build or bundler.

## Phase 1 features
- Three.js 0.160 renderer and scene
- Third-person camera
- Pointer/touch drag camera rotation
- Responsive mobile viewport and adaptive pixel ratio
- Loading screen and engine startup state
- Temporary procedural character preview
- Placeholder test environment
- Network adapter boundary reserved for a future multiplayer backend

## Run locally
Because browser ES modules and remote 3D assets are restricted under `file://`, serve this folder over HTTP.

With Python installed:
```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

On Android, use a static file host or a local HTTP server app/Termux. Opening `index.html` directly may fail because of browser module security restrictions.

## Publish as a website
Upload the complete folder to any static hosting provider that serves `index.html` and preserves the folder structure. No build step is required.

## Dependencies
Three.js is imported from jsDelivr at runtime. Google Fonts are also loaded remotely. Internet access is required for these resources in this initial prototype.

## Important scope notes
- The displayed player is a temporary procedural placeholder, not a final rigged character.
- No actual GLB character, skeletal animation pack, full island map, weapons, combat, bots, multiplayer server or account system is included in Phase 1.
- `NetworkAdapter` is an integration boundary only; it does not provide multiplayer by itself.
- Phase 1 is a foundation and visual test scene, not a complete playable battle royale game.

## Next phase
Replace the placeholder with an original rigged GLB character and animation clips, then build the player movement controller and environment assets.
