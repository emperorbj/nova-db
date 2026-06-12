import { Router } from "express";

import { authenticate } from "../../middlewares/auth.middleware.ts";
import { authorize } from "../../middlewares/role.middleware.ts";

import {
  createQuizHandler,
  getCourseQuizHandler,
  getQuizHandler,
  updateQuizHandler,
  deleteQuizHandler
} from "./quiz.controller.ts";

const router = Router();

router.post(
  "/courses/:courseId/quiz",
  authenticate,
  authorize("admin"),
  createQuizHandler
);

router.get(
  "/courses/:courseId/quiz",
  authenticate,
  authorize("admin","learner"),
  getCourseQuizHandler
);

router.get(
  "/quizzes/:quizId",
  authenticate,
  authorize("admin","learner"),
  getQuizHandler
);

router.patch(
  "/quizzes/:quizId",
  authenticate,
  authorize("admin"),
  updateQuizHandler
);

router.delete(
  "/quizzes/:quizId",
  authenticate,
  authorize("admin"),
  deleteQuizHandler
);

export default router;