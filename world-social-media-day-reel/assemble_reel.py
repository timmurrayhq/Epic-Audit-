#!/usr/bin/env python3
"""
GOamplify - World Social Media Day reel assembler.

Stitches the 11 Seedance 2.0 shots and the 7 Vibe Voice narration segments into
one finished 9:16 vertical MP4, with open captions and the closing question
burned in. No video editor required.

Usage:
    python3 assemble_reel.py

Optional environment variables:
    MUSIC   Path to a licensed music track. If set and the file exists it is
            mixed in underneath the voiceover (ducked). Leave unset for no music.
    FONT    Path to a .ttf/.otf font for the closing text. Auto-detected if unset.

Requirements: ffmpeg and ffprobe on PATH, plus normal outbound internet access
to the Higgsfield CDN (this is what the locked-down build session could not reach).

All visuals are brand-safe: no real platform logos, app UI or screen recordings.
The voiceover copy and the closing question are locked and must not be paraphrased.
"""

import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

# --------------------------------------------------------------------------- #
# Asset sources (Higgsfield CDN). Order in VIDEOS is the on-screen shot order.
# --------------------------------------------------------------------------- #
CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3FSsdaTHMNgAtartSchEzlP8j7y"

VIDEOS = [
    ("S01", f"{CDN}/hf_20260623_192015_f501aac6-c08a-48d9-8f12-010a0233e44b.mp4"),
    ("S02", f"{CDN}/hf_20260623_192019_5b01fe2e-f69a-4018-83c5-f03f9d0b0ad0.mp4"),
    ("S03", f"{CDN}/hf_20260623_192027_b09e2d29-d8f6-4166-a1b7-1633a730d056.mp4"),
    ("S04", f"{CDN}/hf_20260623_192032_79013cac-62e6-4f66-83f4-6204116d6379.mp4"),
    ("S05", f"{CDN}/hf_20260623_192035_a60fa239-cf0b-4c18-9b75-8685280afc21.mp4"),
    ("S06", f"{CDN}/hf_20260623_192038_ecb1e6b8-7a76-47b7-b0af-d302d6d7f90e.mp4"),
    ("S07", f"{CDN}/hf_20260623_192041_89ff0097-8b0f-46ae-b9e4-cf4a0382e615.mp4"),
    ("S08", f"{CDN}/hf_20260623_192043_e7c1233d-f7f2-4290-aef9-02937144979f.mp4"),
    ("S09", f"{CDN}/hf_20260623_192402_ff329e43-b9be-4106-9bf1-3ce507cd3ffc.mp4"),
    ("S10", f"{CDN}/hf_20260623_192406_028261a6-abfd-403c-bbab-456f810b411a.mp4"),
    ("S11", f"{CDN}/hf_20260623_192409_adc7905b-8e92-48be-b09a-1b2a35aca0ae.mp4"),
]

# Voiceover segments, in narration order. Each: (key, url, caption_text).
# The caption text is the locked VO copy - do not paraphrase.
VO = [
    ("A", f"{CDN}/hf_20260623_194401_3e652468-636d-4557-b74c-a87050ce5702.wav",
     "Social media did not become what it is overnight."),
    ("B", f"{CDN}/hf_20260623_194406_efa3db31-6b06-4eb9-96c1-fbcd405b03ce.wav",
     "It started with profiles, friend requests, and sharing updates with people you already knew."),
    ("C", f"{CDN}/hf_20260623_194409_de7d2867-43d3-44ae-bfd8-b029c7d4418a.wav",
     "Then came the feed, where photos, videos, opinions, and trends began moving faster than ever before."),
    ("D", f"{CDN}/hf_20260623_194412_6654b712-d604-4bd8-ae1e-d0e0de74a585.wav",
     "But the biggest shift came when social media stopped waiting for us to choose."),
    ("E", f"{CDN}/hf_20260623_194415_33176593-a0e8-4550-b3a7-b1bce2b67def.wav",
     "Algorithms began choosing for us, serving content based on what we watch, like, skip, and share."),
    ("F", f"{CDN}/hf_20260623_194418_681b060f-7543-4669-b991-41513a6eb554.wav",
     "Today, platforms do more than entertain. They shape conversations, influence decisions, and move culture in real time."),
    ("G", f"{CDN}/hf_20260623_194420_a0d13d43-dbfb-45b0-aa52-88cfcf12c1de.wav",
     "In just over 20 years, social media has transformed from a place to connect into a space where brands are discovered, judged, and remembered."),
]

CLOSING_TEXT = "Where do you think\nsocial media will be\nin the next 20 years?"

# --------------------------------------------------------------------------- #
# Timeline tuning
# --------------------------------------------------------------------------- #
W, H, FPS = 1080, 1920, 30
SHOT_DUR = 4.0          # nominal length per shot S01-S10
CLOSE_DUR = 5.0         # nominal length of the closing shot S11
LEAD = 0.5              # silence before the first line
GAP = 0.35              # gap between spoken segments
MONTAGE_PAUSE = 3.0     # narration breath under the S04 montage (after segment C)
TAIL = 1.0              # minimum silence kept after the last word

# Insert MONTAGE_PAUSE *after* this VO segment key (the Beat 2 montage shot S04).
PAUSE_AFTER = "C"

ROOT = Path(__file__).resolve().parent
ASSETS = ROOT / "assets"
BUILD = ROOT / "build"
OUTPUT = ROOT / "goamplify_wsmd_reel.mp4"

FONT_CANDIDATES = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    "/Library/Fonts/Arial Bold.ttf",
    "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
    "C:/Windows/Fonts/arialbd.ttf",
]


def run(cmd):
    print("  $", " ".join(str(c) for c in cmd))
    subprocess.run(cmd, check=True)


def need(tool):
    if shutil.which(tool) is None:
        sys.exit(f"ERROR: '{tool}' not found on PATH. Install ffmpeg (which bundles {tool}).")


def find_font():
    if os.environ.get("FONT") and Path(os.environ["FONT"]).exists():
        return os.environ["FONT"]
    for c in FONT_CANDIDATES:
        if Path(c).exists():
            return c
    sys.exit("ERROR: no font found for the closing text. Set FONT=/path/to/font.ttf")


def download(url, dest):
    if dest.exists() and dest.stat().st_size > 0:
        return
    run(["curl", "-fSL", "-A", "Mozilla/5.0", url, "-o", str(dest)])


def probe_duration(path):
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "json", str(path)],
        check=True, capture_output=True, text=True,
    )
    return float(json.loads(out.stdout)["format"]["duration"])


def srt_time(t):
    h = int(t // 3600)
    m = int((t % 3600) // 60)
    s = int(t % 60)
    ms = int(round((t - int(t)) * 1000))
    if ms == 1000:
        s += 1
        ms = 0
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def main():
    need("ffmpeg")
    need("ffprobe")
    font = find_font()
    ASSETS.mkdir(exist_ok=True)
    BUILD.mkdir(exist_ok=True)

    # 1. Download everything ------------------------------------------------- #
    print("Downloading source clips and voiceover...")
    for key, url in VIDEOS:
        download(url, ASSETS / f"{key}.mp4")
    for key, url, _ in VO:
        download(url, ASSETS / f"vo_{key}.wav")

    # 2. Work out the narration timeline ------------------------------------ #
    vo_dur = {key: probe_duration(ASSETS / f"vo_{key}.wav") for key, _, _ in VO}
    placements = []  # (key, start, dur, caption)
    t = LEAD
    for key, _, caption in VO:
        placements.append((key, t, vo_dur[key], caption))
        t += vo_dur[key] + GAP
        if key == PAUSE_AFTER:
            t += MONTAGE_PAUSE
    vo_end = placements[-1][1] + placements[-1][2]

    # 3. Video timeline ------------------------------------------------------ #
    base_video = SHOT_DUR * (len(VIDEOS) - 1) + CLOSE_DUR     # 45.0
    final_dur = max(base_video, vo_end + TAIL)
    close_start = SHOT_DUR * (len(VIDEOS) - 1)                # start of S11
    close_extra = final_dur - base_video                     # extend S11 if VO runs long

    print(f"Narration ends at {vo_end:.2f}s; final runtime {final_dur:.2f}s "
          f"(closing frame from {close_start:.2f}s).")

    # 4. Normalise each clip to uniform specs and fixed durations ------------ #
    norm_filter = (
        f"scale={W}:{H}:force_original_aspect_ratio=increase,"
        f"crop={W}:{H},fps={FPS},setsar=1,format=yuv420p"
    )
    concat_list = BUILD / "concat.txt"
    with concat_list.open("w") as lst:
        for idx, (key, _) in enumerate(VIDEOS):
            is_close = idx == len(VIDEOS) - 1
            target = (CLOSE_DUR + close_extra) if is_close else SHOT_DUR
            src = ASSETS / f"{key}.mp4"
            out = BUILD / f"n_{key}.mp4"
            src_dur = probe_duration(src)
            vf = norm_filter
            # If we need more than the clip has (only the closing shot), freeze the tail.
            if target > src_dur + 0.05:
                vf += f",tpad=stop_mode=clone:stop_duration={target - src_dur:.3f}"
            run(["ffmpeg", "-y", "-i", str(src), "-an", "-t", f"{target:.3f}",
                 "-vf", vf, "-c:v", "libx264", "-preset", "medium", "-crf", "18",
                 "-pix_fmt", "yuv420p", "-r", str(FPS), str(out)])
            lst.write(f"file '{out.as_posix()}'\n")

    silent = BUILD / "video_silent.mp4"
    run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", str(concat_list),
         "-c", "copy", str(silent)])

    # 5. Build the voiceover bed -------------------------------------------- #
    inputs = []
    for key, _, _ in VO:
        inputs += ["-i", str(ASSETS / f"vo_{key}.wav")]
    parts, labels = [], []
    for i, (key, start, _dur, _cap) in enumerate(placements):
        ms = int(round(start * 1000))
        parts.append(
            f"[{i}:a]aresample=48000,aformat=channel_layouts=stereo,"
            f"adelay={ms}|{ms}[a{i}]"
        )
        labels.append(f"[a{i}]")
    mix = (";".join(parts) + ";" + "".join(labels) +
           f"amix=inputs={len(placements)}:normalize=0:dropout_transition=0,"
           f"apad,atrim=0:{final_dur:.3f}[vo]")
    vo_bed = BUILD / "vo_bed.m4a"
    run(["ffmpeg", "-y", *inputs, "-filter_complex", mix,
         "-map", "[vo]", "-c:a", "aac", "-b:a", "192k", str(vo_bed)])

    # 6. Captions (open captions for sound-off viewing) --------------------- #
    srt = BUILD / "captions.srt"
    with srt.open("w") as f:
        for i, (_key, start, dur, caption) in enumerate(placements, 1):
            f.write(f"{i}\n{srt_time(start)} --> {srt_time(start + dur)}\n{caption}\n\n")

    # 7. Closing text file (for drawtext) ----------------------------------- #
    closing_txt = BUILD / "closing.txt"
    closing_txt.write_text(CLOSING_TEXT + "\n")

    # 8. Final composite: captions + closing text + audio ------------------- #
    cap_style = (
        "Fontname=DejaVu Sans,Fontsize=15,Bold=1,Alignment=2,MarginV=210,"
        "MarginL=80,MarginR=80,PrimaryColour=&H00FFFFFF,OutlineColour=&H99000000,"
        "BorderStyle=1,Outline=2,Shadow=0"
    )
    srt_path = srt.as_posix().replace(":", r"\:")
    closing_path = closing_txt.as_posix().replace(":", r"\:")
    font_path = font.replace(":", r"\:")
    vf = (
        f"subtitles='{srt_path}':force_style='{cap_style}',"
        f"drawtext=fontfile='{font_path}':textfile='{closing_path}':"
        f"fontcolor=white:fontsize=58:line_spacing=14:"
        f"x=(w-text_w)/2:y=(h-text_h)/2:"
        f"shadowcolor=black@0.6:shadowx=2:shadowy=2:"
        f"enable='between(t,{close_start + 0.6:.2f},{final_dur:.2f})'"
    )

    music = os.environ.get("MUSIC")
    if music and Path(music).exists():
        print(f"Mixing music bed: {music}")
        amix = (
            "[1:a]aresample=48000,aformat=channel_layouts=stereo,asplit=2[vo1][vo2];"
            "[2:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.18[mus];"
            "[mus][vo2]sidechaincompress=threshold=0.05:ratio=8:attack=20:release=400[ducked];"
            "[vo1][ducked]amix=inputs=2:normalize=0:dropout_transition=0,"
            f"apad,atrim=0:{final_dur:.3f}[aout]"
        )
        run(["ffmpeg", "-y", "-i", str(silent), "-i", str(vo_bed), "-i", music,
             "-filter_complex", amix, "-map", "0:v", "-map", "[aout]",
             "-vf", vf, "-c:v", "libx264", "-preset", "medium", "-crf", "18",
             "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k",
             "-t", f"{final_dur:.3f}", str(OUTPUT)])
    else:
        run(["ffmpeg", "-y", "-i", str(silent), "-i", str(vo_bed),
             "-map", "0:v", "-map", "1:a",
             "-vf", vf, "-c:v", "libx264", "-preset", "medium", "-crf", "18",
             "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k",
             "-t", f"{final_dur:.3f}", str(OUTPUT)])

    print(f"\nDone -> {OUTPUT}")
    print("If captions sit too high/low, tweak MarginV in cap_style; "
          "for music pass MUSIC=/path/to/track.mp3.")


if __name__ == "__main__":
    main()
