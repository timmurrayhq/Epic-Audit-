# GOamplify - World Social Media Day reel

A scroll-stopping brand film for GOamplify's Instagram marking World Social Media
Day (30 June). It traces social media's evolution from early-web nostalgia to
today's algorithm-driven, culture-shaping world, and ends on an open question.

- Format: 9:16 vertical, 1080x1920
- Runtime: approximately 45 seconds
- Visuals: 11 Seedance 2.0 shots (silent, brand-safe - no real logos, app UI or
  screen recordings)
- Voiceover: 7 segments generated from the cloned voice "Tim-Murray-June-26" via
  Vibe Voice (accent-preserving)
- Captions and closing text are burned in at assembly time

## Why this is a script and not a finished file in the repo

The build session that generated the assets runs behind an egress policy that
blocks the Higgsfield media CDN, so the clips and voiceover could not be pulled
in to stitch there. This assembler downloads the media and produces the finished
MP4 from any machine with normal internet access. No video editor required.

## Run it

Prerequisites: `ffmpeg` and `ffprobe` (ffmpeg bundles both), Python 3, internet
access to the Higgsfield CDN.

```bash
cd world-social-media-day-reel
./assemble_reel.sh
# output -> goamplify_wsmd_reel.mp4
```

Optional music bed (ducked under the voiceover):

```bash
MUSIC=/path/to/licensed_track.mp3 ./assemble_reel.sh
```

The closing-text font is auto-detected; override with `FONT=/path/to/font.ttf`.

## What the assembler does

1. Downloads the 11 shots and 7 voiceover segments into `assets/`.
2. Probes each voiceover segment's length and lays a continuous narration with a
   3-second breath under the Beat 2 montage (shot S04) so the lines stay aligned
   to the visuals.
3. Normalises every shot to 1080x1920 / 30fps and concatenates them.
4. Mixes the voiceover bed, burns in open captions (Instagram is watched on mute)
   and the exact closing question over the final reflective frame.
5. Writes `goamplify_wsmd_reel.mp4`.

## Locked copy

Voiceover (do not paraphrase):

> Social media did not become what it is overnight. It started with profiles,
> friend requests, and sharing updates with people you already knew. Then came
> the feed, where photos, videos, opinions, and trends began moving faster than
> ever before. But the biggest shift came when social media stopped waiting for
> us to choose. Algorithms began choosing for us, serving content based on what
> we watch, like, skip, and share. Today, platforms do more than entertain. They
> shape conversations, influence decisions, and move culture in real time. In
> just over 20 years, social media has transformed from a place to connect into
> a space where brands are discovered, judged, and remembered.

Closing on-screen text (exact):

> Where do you think social media will be in the next 20 years?

## Shot to voiceover map

| Shot | Beat | Visual (summary) | Voiceover segment |
|---|---|---|---|
| S01 | 1 | Warm CRT bedroom, generic early-web profile | A |
| S02 | 1 | Hands typing, pixelated avatars, add-friend button | B |
| S03 | 2 | Clean modern abstract content-card scroll | C |
| S04 | 2 | Fast montage of generic content cards | none (montage breath) |
| S05 | 2 | Friends in Bahrain sharing a phone, laughing | D |
| S06 | 3 | Hand holding a phone, generic full-screen player | E |
| S07 | 3 | Phone view with subtle play/heart/eye/share glyphs | E |
| S08 | 3 | Abstract glyphs swiping through frame | F |
| S09 | 3 | Close-up, young person in Bahrain swiping, eye reflection | F |
| S10 | 4 | Match cut: early-web profile evolves into modern feed | G |
| S11 | 4 | Reflective person in Bahrain, negative space, closing text | none (closing question) |

## Still open

- Music is not included. Supply a licensed track via the `MUSIC` variable, or
  leave it for a VO-only cut.
- No end card and no logo by design; the film ends on the closing question.
