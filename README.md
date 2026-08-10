# Auto Wala — Music & Horn

Vercel-ready React/Vite music site with an animated cinematic auto-rickshaw highway background.

## Features
- Cinematic auto-rickshaw road artwork as the main background
- Subtle camera/perspective animation
- Animated dust/haze behind the auto
- 80-song YouTube playlist
- Play/pause, previous/next, shuffle, repeat, seek and mute
- Playlist drawer
- Custom `public/auto-horn.wav` fun horn
- Responsive layout
- YouTube IFrame API

## Run
```bash
npm install
npm run dev
```

Then open the `http://localhost:5173` URL.

## Vercel
Import the entire folder into Vercel.


### Playback resilience

The player now automatically skips a YouTube video when YouTube reports an unavailable/non-embeddable video, instead of getting stuck. The playlist drawer has its own scroll area so all 80 tracks are reachable.
