# Chetan & Pragati — Wedding Invitation

Live: https://chetan-wedding-invitation.netlify.app

14 December 2026 · Shri Mata Kanyaka Sabhagruh, Gondpipari, Maharashtra

## Run locally

```
python serve.py
```

Then open http://localhost:8765/all-invite/vrindavan/demo/

## Where to edit

- Text, names, dates, events, languages (English / मराठी): `all-invite/vrindavan/demo/wedding.json`
  (the Marathi text lives under the `"hi"` keys; the app shows it as मराठी)
- Couple photos: `all-invite/vrindavan/resources/assets/couple-*.webp` (keep the same copies in `demo/assets/`)
- Style tweaks: `all-invite/vrindavan/resources/custom.css`

## Publish an update

Drag this folder onto the site's **Deploys** page on app.netlify.com, or run:

```
npx netlify-cli deploy --dir . --prod
```
