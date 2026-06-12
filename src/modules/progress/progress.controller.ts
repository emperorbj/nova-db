import type { Request, Response } from "express";

import {
  getCourseProgress,
  completeTopic
} from "./progress.service.ts";

export const getProgressHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const progress =
        await getCourseProgress(
          req.user.userId,
          req.params.courseId as string
        );

      return res.status(200).json({
        success: true,
        message:
          "Progress fetched successfully.",
        data: progress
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

export const completeTopicHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const progress =
        await completeTopic(
          req.user.userId,
          req.params.topicId as string
        );

      return res.status(200).json({
        success: true,
        message:
          "Topic completed successfully.",
        data: progress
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