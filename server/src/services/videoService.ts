import fs from "fs-extra";
import path from "path";
import ApiError from "../utils/ApiError.js";

const UPLOAD_DIR = path.join(process.cwd(), "uploads", "videos");

class VideoService {
  async ensureUploadDir(): Promise<void> {
    try {
      await fs.ensureDir(UPLOAD_DIR);
    } catch (error) {
      const err = error as Error;
      throw new ApiError(500, `Failed to create upload directory: ${err.message}`);
    }
  }

  getVideoPath(filename: string): string {
    return path.join(UPLOAD_DIR, filename);
  }

  async videoExists(filename: string): Promise<boolean> {
    try {
      const filePath = this.getVideoPath(filename);
      await fs.access(filePath, fs.constants.F_OK);
      return true;
    } catch {
      return false;
    }
  }

  async getVideoStats(filename: string): Promise<fs.Stats> {
    const filePath = this.getVideoPath(filename);
    const exists = await this.videoExists(filename);

    if (!exists) {
      throw new ApiError(404, `Video file not found: ${filename}`);
    }

    try {
      return await fs.stat(filePath);
    } catch (error) {
      const err = error as Error;
      throw new ApiError(500, `Failed to read file stats: ${err.message}`);
    }
  }

  createVideoStream(filename: string, start: number, end: number): fs.ReadStream {
    const filePath = this.getVideoPath(filename);
    return fs.createReadStream(filePath, { start, end });
  }
}

export const videoService = new VideoService();
