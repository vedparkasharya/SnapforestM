# StickerVerse 🐾

A mobile-first, installable sticker gallery prototype. Includes searchable sticker packs, category filters, favourites saved locally, share/download as SVG, and offline caching.

## Run locally

Serve this folder with any static web server (service workers require localhost or HTTPS):

```bash
npx serve .
```

Open `index.html` through the local server. On Android Chrome, use **Install app** / **Add to Home screen**.

## Current scope

- 16 starter reaction/cat stickers rendered as emoji artwork in exportable SVG cards.
- Search, category filters, saved stickers, Web Share and download fallback.
- PWA manifest and service worker for offline app shell.

## Next steps for a Play Store release

This is a PWA prototype, not an Android APK yet. To publish on Google Play, wrap the hosted PWA with a maintained Android Trusted Web Activity (Bubblewrap) or migrate the UI to a native Android app, configure signing, privacy policy, content rights, and Play Console listing. Replace starter emoji artwork with original sticker illustrations and verify all uploaded reference media rights before release.
