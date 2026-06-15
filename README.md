# QR Code Generator

A production-ready QR code generator built with React, TypeScript, Vite and Tailwind CSS.

## Features

- **5 content types**: URL, Text (Unicode/Vietnamese), Email (`mailto:`), Phone (`tel:`), WiFi (`WIFI:T:...`)
- **Customization**: size (150–500px), color presets, custom foreground/background colors, center logo upload
- **Export**: download as PNG or copy directly to the clipboard
- **Validation**: friendly inline error messages for every content type
- **AI moderation**: content is checked by Gemini 2.5 Flash (SAFE/UNSAFE) before a QR code is generated
- **History**: every successful generation is saved to Firebase Firestore and shown in the UI

## Getting started

```bash
npm install
cp .env.example .env   # then fill in your API keys
npm run dev
```

## Environment variables

See [.env.example](.env.example).

| Variable | Description |
| --- | --- |
| `VITE_GEMINI_API_KEY` | Google Gemini API key, used for content moderation ([get one here](https://aistudio.google.com/app/apikey)) |
| `VITE_FIREBASE_API_KEY` | Firebase Web API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase auth domain |
| `VITE_FIREBASE_PROJECT_ID` | Firebase project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Firebase messaging sender ID |
| `VITE_FIREBASE_APP_ID` | Firebase app ID |

If Firebase or Gemini keys are not provided, the app degrades gracefully: history is kept in memory only for the session, and moderation is skipped (fails open).

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — type-check and build for production
- `npm run lint` — run ESLint
- `npm run preview` — preview the production build

## Project structure

```
src/
  components/   UI components (forms, panels, preview, history, etc.)
  pages/        Top-level pages (HomePage)
  services/     External service integrations (Gemini moderation)
  hooks/        React hooks (form state, customization, history, generation)
  types/        Shared TypeScript types
  utils/        Validation, QR content building, color presets, export helpers
  firebase/     Firebase app config and Firestore history service
```
