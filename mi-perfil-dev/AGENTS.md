# AGENTS.md

Expo / React Native app (blank TypeScript template). Spanish-language UI and README; inline code/comments are English by default — keep new UI text in Spanish.

## Layout gotcha

- All project files live in `mi-perfil-dev/` (this dir). The parent (`Movil/`) only holds `.git` and has no commits. Run every `npm`/`expo` command with `workdir = mi-perfil-dev`.
- Entry point: `index.ts` → `registerRootComponent(App)` → `App.tsx`. There is no `components/` dir; keep the single-file structure.

## Versions and toolchain

- Expo SDK ~54, React Native 0.81.5, React 19.1.0, TypeScript ~5.9.2 (`"strict": true`), npm only (no pnpm/yarn).
- New Architecture on (`newArchEnabled: true`), Android edge-to-edge enabled.
- Pin to versioned docs: https://docs.expo.dev/versions/v54.0.0/ — Expo APIs have changed across SDKs; don't trust general web snippets.

## Commands

- `npm install` then `npx expo start` (or `--android` / `--ios` / `--web`) to run in Expo Go.
- No test or lint scripts exist. The only verification is `npx tsc --noEmit` (run from `mi-perfil-dev`). No CI configured.

## App specifics

- All displayed data comes from the `PROFILE` constant at the top of `App.tsx`.
- Avatar is a remote DiceBear URL (https://api.dicebear.com/9.x/personas/png?seed=Jean...), so rendering needs network access in Expo Go.
- Likes/state and styles use plain React Native primitives (`useState`, `Pressable`, `StyleSheet`) — no third-party UI libraries, no themes.