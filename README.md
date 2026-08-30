# Tourdex

Tourdex is a React Native field guide that turns the camera into a Pokédex for places. Point it at a building, monument, or public artwork and it creates a collectible entry with its identity, story, architectural details, and useful context.

## What is included

- Expo SDK 54 React Native app for iOS and Android, compatible with the current Expo Go store app
- Camera-first landmark scanner with optional location context
- OpenAI Responses API vision integration with strict structured output
- Secure local Node API so the OpenAI key never ships in the app
- Persistent personal Tourdex collection
- Clearly labeled demo mode when no API URL is configured

## Run it

Requirements: Node.js 22.13 or newer and a physical iOS or Android device for the best camera experience.

```bash
npm install
cp .env.example .env
```

Set `OPENAI_API_KEY` in `.env`. For a physical phone, set `EXPO_PUBLIC_API_URL` to your computer's LAN address (for example `http://192.168.1.10:8787`), not `localhost`.

Start the API and mobile app in separate terminals:

```bash
npm run api
npm start
```

Open the QR code with a compatible development build. Camera and foreground location permissions are requested only when needed.

## API design

The phone sends a compressed JPEG and optional coordinates to `POST /analyze`. The server sends a multimodal request to the OpenAI Responses API and enforces a JSON schema before returning the field entry. Responses use `store: false`; the included server does not write photos to disk.

Before publishing, add user authentication, production rate limiting, observability, an explicit privacy policy, and a hosted API over HTTPS.
