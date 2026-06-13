import { Router } from "express";

import { authenticate } from "../../middlewares/auth.middleware.ts";
import { authorize } from "../../middlewares/role.middleware.ts";

import {
  submitQuizHandler,
  getQuizResultHandler,
  getMyQuizResultsHandler
} from "./quizAttempt.controller.ts";

const router = Router();

router.post(
  "/quizzes/:quizId/submit",
  authenticate,
  authorize("learner","admin"),
  submitQuizHandler
);

router.get(
  "/quizzes/:quizId/result",
  authenticate,
  authorize("learner"),
  getQuizResultHandler
);

router.get(
  "/my-quiz-results",
  authenticate,
  authorize("learner"),
  getMyQuizResultsHandler
);

export default router;