import type {
  Request,
  Response
} from "express";

import {
  submitQuiz,
  getQuizResult,
  getMyQuizResults
} from "./quizAttempt.service.ts";


export const submitQuizHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const result =
        await submitQuiz(
          req.user.userId,
          req.params.quizId as string,
          req.body.answers
        );

      return res.status(200).json({
        success: true,
        message:
          "Quiz submitted successfully.",
        data: {
          score:
            result.score,
          passed:
            result.passed,
          correctAnswers:
            result.correctAnswers,
          totalQuestions:
            result.totalQuestions
        }
      });
    } catch (error: any) {
      return res
        .status(
          error.statusCode || 500
        )
        .json({
          success: false,
          message:
            error.message
        });
    }
  };


  export const getQuizResultHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const result =
        await getQuizResult(
          req.user.userId,
          req.params.quizId as string
        );

      return res.status(200).json({
        success: true,
        message:
          "Quiz result fetched successfully.",
        data: result
      });
    } catch (error: any) {
      return res
        .status(
          error.statusCode || 500
        )
        .json({
          success: false,
          message:
            error.message
        });
    }
  };


  export const getMyQuizResultsHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const results =
        await getMyQuizResults(
          req.user.userId
        );

      return res.status(200).json({
        success: true,
        message:
          "Quiz results fetched successfully.",
        data: results
      });
    } catch (error: any) {
      return res
        .status(
          error.statusCode || 500
        )
        .json({
          success: false,
          message:
            error.message
        });
    }
  };