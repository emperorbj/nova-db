import { Router } from "express";

import { authenticate } from "../../middlewares/auth.middleware.ts";
import { authorize } from "../../middlewares/role.middleware.ts";

import {
  enrollInCourseHandler,
  getMyEnrollmentsHandler,
  getEnrollmentHandler
} from "./enrollment.controller.ts";

const router = Router();

router.post(
  "/enrollments/:courseId",
  authenticate,
  authorize("learner","admin"),
  enrollInCourseHandler
);

router.get(
  "/enrollments/me",
  authenticate,
  authorize("learner","admin"),
  getMyEnrollmentsHandler
);

router.get(
  "/enrollments/:courseId",
  authenticate,
  authorize("learner","admin"),
  getEnrollmentHandler
);

export default router;