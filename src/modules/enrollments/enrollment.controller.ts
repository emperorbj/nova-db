import type { Request, Response } from "express";

import {
  enrollInCourse,
  getMyEnrollments,
  getEnrollmentByCourse
} from "./enrollment.service.ts";

export const enrollInCourseHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const enrollment =
        await enrollInCourse(
          req.user.userId,
          req.params.courseId as string
        );

      return res.status(201).json({
        success: true,
        message:
          "Successfully enrolled in course.",
        data: enrollment
      });
    } catch (error: any) {
      return res
        .status(
          error.statusCode || 500
        )
        .json({
          success: false,
          message:
            error.message ||
            "Failed to enroll."
        });
    }
  };

export const getMyEnrollmentsHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const enrollments =
        await getMyEnrollments(
          req.user.userId
        );

      return res.status(200).json({
        success: true,
        message:
          "Enrollments fetched successfully.",
        data: enrollments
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

export const getEnrollmentHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const enrollment =
        await getEnrollmentByCourse(
          req.user.userId,
          req.params.courseId as string
        );

      return res.status(200).json({
        success: true,
        message:
          "Enrollment fetched successfully.",
        data: enrollment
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