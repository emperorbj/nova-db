import { Router } from "express";

import { authenticate } from "../../middlewares/auth.middleware.ts";
import { authorize } from "../../middlewares/role.middleware.ts";

import {
  createTopicHandler,
  getTopicsHandler,
  getTopicHandler,
  updateTopicHandler,
  deleteTopicHandler
} from "./topic.controller.ts";

const router = Router();

router.post(
  "/modules/:moduleId/topics",
  authenticate,
  authorize("admin"),
  createTopicHandler
);

router.get(
  "/modules/:moduleId/topics",
  authenticate,
  authorize("admin","learner"),
  getTopicsHandler
);

router.get(
  "/topics/:topicId",
  authenticate,
  authorize("admin","learner"),
  getTopicHandler
);

router.patch(
  "/topics/:topicId",
  authenticate,
  authorize("admin"),
  updateTopicHandler
);

router.delete(
  "/topics/:topicId",
  authenticate,
  authorize("admin"),
  deleteTopicHandler
);

export default router;