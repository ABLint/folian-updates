# Folian Native Desktop Update Feed

This directory is the deployable native updater feed for Folian Desktop. It is independent of Folian Studio and does not contain project data.

## Routes

```text
/desktop
/desktop/beta/darwin-arm64.json
/desktop/stable/darwin-arm64.json
```

The JSON files use the Squirrel.Mac format consumed by Electron `autoUpdater`. Signed ZIP and DMG artifacts live at immutable public release URLs.

## Deploy

```bash
npm test
npx vercel --prod --yes
```

Production domain:

```text
https://updates.folian.app
```

Before tester distribution, confirm that this custom domain is attached to the Vercel project and that both channel URLs return HTTP 200.

## Safety

- Keep previous signed releases available.
- Never replace a published asset in place.
- Validate channel JSON before deployment.
- Roll back discovery by changing channel JSON, not by deleting artifacts.
