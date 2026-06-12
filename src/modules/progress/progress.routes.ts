import { Router } from "express";

import { authenticate } from "../../middlewares/auth.middleware.ts";
import { authorize } from "../../middlewares/role.middleware.ts";

import {
  getProgressHandler,
  completeTopicHandler
} from "./progress.controller.ts";

const router = Router();

router.get(
  "/progress/:courseId",
  authenticate,
  authorize("learner"),
  getProgressHandler
);

router.patch(
  "/progress/topics/:topicId/complete",
  authenticate,
  authorize("learner"),
  completeTopicHandler
);

export default router;