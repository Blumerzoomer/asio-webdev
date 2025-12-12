import type { Request, Response } from "express";
import { videoService } from "../services/videoService.js";
import ApiError from "../utils/ApiError.js";

class VideoController {
  async uploadVideo(req: Request, res: Response): Promise<void> {
    if (!req.file) {
      throw new ApiError(400, "No video file provided. Use field name 'video'.");
    }

    const filename = req.file.filename;

    res.status(201).json({
      success: true,
      data: {
        url: `/videos/${filename}`,
        streamUrl: `/api/stream/${filename}`,
      },
    });
  }

  async streamVideo(req: Request, res: Response): Promise<void> {
    const { filename } = req.params;

    if (!filename) {
      throw new ApiError(400, "Filename parameter is required");
    }

    const exists = await videoService.videoExists(filename);
    if (!exists) {
      throw new ApiError(404, `Video file not found: ${filename}`);
    }

    const stats = await videoService.getVideoStats(filename);
    const fileSize = stats.size;

    const range = req.headers.range;

    if (!range) {
      res.setHeader("Content-Type", "video/mp4");
      res.setHeader("Content-Length", fileSize);
      res.setHeader("Accept-Ranges", "bytes");
      res.status(200);

      const stream = videoService.createVideoStream(filename, 0, fileSize - 1);
      stream.pipe(res);
      return;
    }

    const rangeMatch = range.match(/bytes=(\d+)-(\d*)/);
    if (!rangeMatch) {
      throw new ApiError(416, "Invalid Range header format");
    }

    const start = parseInt(rangeMatch[1] || "0", 10);
    const end = rangeMatch[2] ? parseInt(rangeMatch[2], 10) : fileSize - 1;

    if (start >= fileSize || end >= fileSize || start > end) {
      res.setHeader("Content-Range", `bytes */${fileSize}`);
      throw new ApiError(416, "Range Not Satisfiable");
    }

    const chunkSize = end - start + 1;

    res.setHeader("Content-Range", `bytes ${start}-${end}/${fileSize}`);
    res.setHeader("Accept-Ranges", "bytes");
    res.setHeader("Content-Length", chunkSize);
    res.setHeader("Content-Type", "video/mp4");
    res.status(206);

    const stream = videoService.createVideoStream(filename, start, end);
    stream.pipe(res);

    stream.on("error", (error: Error) => {
      console.error("Stream error:", error);
      if (!res.headersSent) {
        res.status(500).json({ success: false, message: "Stream error occurred" });
      }
    });
  }
}

export const videoController = new VideoController();
