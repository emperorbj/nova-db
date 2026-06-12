import { Router } from "express";

import { authenticate } from "../../middlewares/auth.middleware.ts";
import { authorize } from "../../middlewares/role.middleware.ts";

import {
  createCourseHandler,
  getCoursesHandler,
  getCourseHandler,
  updateCourseHandler,
  publishCourseHandler,
  deleteCourseHandler
} from "./course.controller.ts";

const router = Router();

router.post(
  "/",
  authenticate,
  authorize("admin"),
  createCourseHandler
);

router.get(
  "/",
  authenticate,
  authorize("admin","learner"),
  getCoursesHandler
);

router.get(
  "/:courseId",
  authenticate,
  authorize("admin","learner"),
  getCourseHandler
);

router.patch(
  "/:courseId",
  authenticate,
  authorize("admin"),
  updateCourseHandler
);

router.patch(
  "/:courseId/publish",
  authenticate,
  authorize("admin"),
  publishCourseHandler
);

router.delete(
  "/:courseId",
  authenticate,
  authorize("admin"),
  deleteCourseHandler
);

export default router;