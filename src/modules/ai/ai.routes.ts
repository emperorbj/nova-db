import { Router } from "express";

import {
  authenticate
} from "../../middlewares/auth.middleware.ts";

import {
  authorize
} from "../../middlewares/role.middleware.ts";

import {
  generateCourseOutlineHandler,
  generateTopicContentHandler,
  generateQuizHandler,
  generateImageHandler
} from "./ai.controller.ts";

const router = Router();

router.post(
  "/course-outline",
  authenticate,
  authorize("admin"),
  generateCourseOutlineHandler
);

router.post(
  "/topic-content",
  authenticate,
  authorize("admin"),
  generateTopicContentHandler
);

router.post(
  "/quiz",
  authenticate,
  authorize("admin"),
  generateQuizHandler
);

router.post(
  "/image",
  authenticate,
  authorize("admin"),
  generateImageHandler
);

export default router;