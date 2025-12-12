import { Router } from "express";
import { videoController } from "../controllers/videoController.js";
import { videoUpload } from "../middleware/videoUpload.js";
import asyncHandler from "../middleware/asyncHandler.js";

const videoRouter = Router();

videoRouter.post(
  "/upload/video",
  (req, res, next) => {
    videoUpload(req, res, (err) => {
      if (err) {
        return next(err);
      }
      next();
    });
  },
  asyncHandler(videoController.uploadVideo.bind(videoController))
);

videoRouter.get("/stream/:filename", asyncHandler(videoController.streamVideo.bind(videoController)));

export default videoRouter;
