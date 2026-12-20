import {
  addViewsToVideosService,
  getAllVideoService,
  getAllVideosOfUserService,
  getVideoByIdService,
  updateVideoService,
  uploadVideo_service,
} from "../services/video.service";
import { verifyJWT } from "../middleware/isUserLoggedIn";
import { Router } from "express";
import { generateSignedUrl } from "../infrastructure/storage/S3_provider";

const router = Router();

router.post("/generateSignedUrl", generateSignedUrl);

router.post("/uploadVideo", verifyJWT, uploadVideo_service);

router.patch("/:videoId", verifyJWT, updateVideoService);

router.get("/:videoId", getVideoByIdService);

router.get("/", getAllVideoService);

router.get("/user/:userId", getAllVideosOfUserService);

router.post("/:videoId/views", addViewsToVideosService);

export default router;
