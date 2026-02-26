import ffmpeg from "fluent-ffmpeg";
import { promises as fs } from "fs";
import path from "path";
import os from "os";
import { FrameData } from "./types";

// Try to use system ffmpeg or set path from env
const ffmpegBinaryPath = process.env.FFMPEG_PATH || "ffmpeg";
ffmpeg.setFfmpegPath(ffmpegBinaryPath);

const TARGET_TIMESTAMPS = [0, 1, 3, 5, 10]; // seconds

/**
 * Extract key frames from a video URL at specified timestamps.
 * Returns base64-encoded JPEG frames for Claude vision analysis.
 *
 * Requires ffmpeg to be installed on the system.
 * Set FFMPEG_PATH env var to specify a custom binary path.
 */
export async function extractFrames(
  videoUrl: string
): Promise<FrameData[]> {
  const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "frames-"));
  const frames: FrameData[] = [];

  try {
    // First, get video duration to cap timestamps
    const duration = await getVideoDuration(videoUrl);
    const midpoint = duration / 2;

    // Filter timestamps to be within video duration
    const timestamps = TARGET_TIMESTAMPS.filter((t) => t <= duration).map(
      (t) => (t > midpoint && t === 10 ? midpoint : t)
    );

    // Ensure we have at least the first frame
    if (timestamps.length === 0) {
      timestamps.push(0);
    }

    // Extract frames using ffmpeg
    await new Promise<void>((resolve, reject) => {
      ffmpeg(videoUrl)
        .on("end", () => resolve())
        .on("error", (err: Error) => reject(err))
        .screenshots({
          timestamps: timestamps.map((t) => `${t}`),
          filename: "frame-%i.jpg",
          folder: tempDir,
          size: "480x?", // Resize to 480px wide for efficiency
        });
    });

    // Read frames and convert to base64
    const files = await fs.readdir(tempDir);
    const jpgFiles = files
      .filter((f) => f.endsWith(".jpg"))
      .sort();

    for (let i = 0; i < jpgFiles.length; i++) {
      const filePath = path.join(tempDir, jpgFiles[i]);
      const buffer = await fs.readFile(filePath);
      frames.push({
        timestamp: timestamps[i] ?? i,
        base64: buffer.toString("base64"),
      });
    }

    return frames;
  } catch (error) {
    console.error("Frame extraction failed:", error);
    return [];
  } finally {
    // Clean up temp directory
    try {
      await fs.rm(tempDir, { recursive: true });
    } catch {
      // Ignore cleanup errors
    }
  }
}

/**
 * Get video duration in seconds.
 */
function getVideoDuration(videoUrl: string): Promise<number> {
  return new Promise((resolve, reject) => {
    ffmpeg.ffprobe(videoUrl, (err, metadata) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(metadata.format.duration ?? 30);
    });
  });
}
