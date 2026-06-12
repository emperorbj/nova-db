import type { Request, Response } from "express";

import {
  createQuiz,
  getQuizByCourse,
  getQuizById,
  updateQuiz,
  deleteQuiz
} from "./quiz.service.ts";

export const createQuizHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const quiz =
        await createQuiz(
          req.params.courseId as string,
          req.body
        );

      return res.status(201).json({
        success: true,
        message:
          "Final quiz created successfully.",
        data: quiz
      });
    } catch (error: any) {
      return res
        .status(error.statusCode || 500)
        .json({
          success: false,
          message:
            error.message
        });
    }
  };


  export const getCourseQuizHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const quiz =
        await getQuizByCourse(
          req.params.courseId as string
        );

      return res.status(200).json({
        success: true,
        message:
          "Quiz fetched successfully.",
        data: quiz
      });
    } catch (error: any) {
      return res
        .status(error.statusCode || 500)
        .json({
          success: false,
          message:
            error.message
        });
    }
  };


  export const getQuizHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const quiz =
        await getQuizById(
          req.params.quizId as string
        );

      return res.status(200).json({
        success: true,
        message:
          "Quiz fetched successfully.",
        data: quiz
      });
    } catch (error: any) {
      return res
        .status(error.statusCode || 500)
        .json({
          success: false,
          message:
            error.message
        });
    }
  };


  export const updateQuizHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const quiz =
        await updateQuiz(
          req.params.quizId as string,
          req.body
        );

      return res.status(200).json({
        success: true,
        message:
          "Quiz updated successfully.",
        data: quiz
      });
    } catch (error: any) {
      return res
        .status(error.statusCode || 500)
        .json({
          success: false,
          message:
            error.message
        });
    }
  };


  export const deleteQuizHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      await deleteQuiz(
        req.params.quizId as string
      );

      return res.status(200).json({
        success: true,
        message:
          "Quiz deleted successfully."
      });
    } catch (error: any) {
      return res
        .status(error.statusCode || 500)
        .json({
          success: false,
          message:
            error.message
        });
    }
  };