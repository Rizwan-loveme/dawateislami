# Dawateislami – 2D animation (Remotion, 9:16)

Flat 2D animation driven by `dawateislami.m4a` (2:15, 30 fps = 4075 frames):
audio-reactive circular spectrum, swaying lanterns, mosque skyline, twinkling stars,
and a sky that moves from night to sunrise over the length of the audio.

## Render on GitHub (no local setup)
1. Create a repo and upload **everything in this zip** (keep `.github/workflows/render.yml`).
2. Actions tab -> **Render Video** -> *Run workflow* -> choose `hd` (1080x1920) or `4k` (2160x3840).
   Pushing to `main` also renders HD automatically.
3. Download the `dawateislami-hd` / `dawateislami-4k` artifact: MP4 + thumbnail (PNG and JPG).
   Tick *publish_release* to also attach the files to a GitHub Release.

## Local
```
npm install
npm run studio        # live preview
npm run render:hd     # out/video-hd.mp4
npm run render:4k     # out/video-4k.mp4
npm run thumb:hd      # out/thumbnail-hd.png
```

## Customise
- Title / subtitle: `theme.ts` (`TITLE`, `SUBTITLE`)
- Colours per phase: `theme.ts` (`PHASES`)
- New audio: replace `dawateislami.m4a` (same name), run `npm run analyze` (needs ffmpeg + numpy),
  and the length/animation update automatically.
