# Omi widget kit

Small React/TypeScript widgets for the Omi desktop app (`desktop/windows`), a
shared vocabulary for describing them, a generator for new ones, and a
Storybook preview with snapshot checks.

It uses the desktop app's own Tailwind config and stylesheet, so previews look
like the app.

## Commands

```
npm install
npm run storybook            # preview at http://localhost:6006
npm run new-widget -- "Battery level" --size chip --slots bar,hub-home
npm test                     # vocabulary and generator checks
npm run build-storybook && npm run snapshots   # compare every story with snapshots/baseline
npm run snapshots:update     # accept the current pictures as the new baseline
npm run check                # all of the above
```

## How it fits together

- `src/vocabulary.ts` holds the words: sizes (`chip`, `row`, `tile`, `panel`),
  states (`loading`, `empty`, `ready`, `error`), slots (where in the app a widget
  goes), tones and parts. The Storybook "Vocabulary" page, the generator and the
  tests all read this file.
- `src/kit` holds the parts widgets are built from.
- `src/widgets/<id>` holds one widget each: a view and its stories. A view gets
  `{ state, data }` and only draws. Loading data stays in the app, so every
  state can be previewed with plain props.
- `snapshots/baseline` holds one picture per story. `npm run snapshots` fails
  when a picture changes and writes the changed pixels to `snapshots/diff`.
  `storybook-static` is a plain static site, so Chromatic or Meticulous can
  also be pointed at it.

## Decisions and limits

- Widgets are not wired into the desktop app yet. The app's home screen slot
  (`src/renderer/src/components/home/hub/hubHomeWidgetsSlot.ts`) takes one
  component; a widget plugs in by wrapping its view with the app's data hook.
- Snapshot pictures depend on the browser and fonts. Make the baseline on the
  machine that runs the check.
- Sample data in stories is for the preview only.
