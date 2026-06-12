import { Router } from "express";

import { authenticate } from "../../middlewares/auth.middleware.ts";
import { authorize } from "../../middlewares/role.middleware.ts";

import { upload } from "../../middlewares/upload.middleware.ts";

import {
  uploadImageHandler,
  uploadVideoHandler
} from "./upload.controller.ts";

const router = Router();

router.post(
  "/uploads/image",
  authenticate,
  authorize("admin"),
  upload.single("image"),
  uploadImageHandler
);

router.post(
  "/uploads/video",
  authenticate,
  authorize("admin"),
  upload.single("video"),
  uploadVideoHandler
);

export default router;