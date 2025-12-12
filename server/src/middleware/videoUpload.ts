import multer from "multer";
import path from "path";
import fs from "fs-extra";
import type { Request } from "express";
import ApiError from "../utils/ApiError.js";

const UPLOAD_DIR = path.join(process.cwd(), "uploads", "videos");

async function ensureUploadDir(): Promise<void> {
  try {
    await fs.ensureDir(UPLOAD_DIR);
  } catch (error) {
    const err = error as Error;
    throw new ApiError(500, `Failed to create upload directory: ${err.message}`);
  }
}

ensureUploadDir().catch((err) => {
  console.error("Failed to initialize upload directory:", err);
});

const storage = multer.diskStorage({
  destination: async (req: Request, file: Express.Multer.File, cb: (error: Error | null, destination: string) => void) => {
    try {
      await ensureUploadDir();
      cb(null, UPLOAD_DIR);
    } catch (error) {
      cb(error as Error, "");
    }
  },
  filename: (req: Request, file: Express.Multer.File, cb: (error: Error | null, filename: string) => void) => {
    const sanitizedFilename = file.originalname.replace(/[^a-zA-Z0-9.-]/g, "_");
    cb(null, sanitizedFilename);
  },
});

export const videoUpload = multer({
  storage,
  limits: {
    fileSize: 1024 * 1024 * 1024,
  },
  fileFilter: (req: Request, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    const allowedMimes = ["video/mp4", "video/mpeg", "video/quicktime", "video/x-msvideo", "video/webm", "video/x-matroska"];

    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new ApiError(400, `Invalid file type. Allowed types: ${allowedMimes.join(", ")}`) as any);
    }
  },
}).single("video");
