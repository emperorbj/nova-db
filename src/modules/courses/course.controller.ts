import type { Request, Response } from "express";

import {
  createCourse,
  getCourses,
  getCourseById,
  updateCourse,
  publishCourse,
  deleteCourse
} from "./course.service.ts";

export const createCourseHandler = async (
  req: any,
  res: Response
) => {
  try {
    const course = await createCourse(
      req.body,
      req.user.userId
    );

    return res.status(201).json({
      success: true,
      message: "Course created successfully.",
      data: course
    });
  } catch (error: any) {
    return res
      .status(error.statusCode || 500)
      .json({
        success: false,
        message:
          error.message ||
          "Failed to create course."
      });
  }
};

export const getCoursesHandler = async (
  req: Request,
  res: Response
) => {
  try {
    const page =
      Number(req.query.page) || 1;

    const limit =
      Number(req.query.limit) || 20;

    const courses =
      await getCourses(
        page,
        limit
      );

    return res.status(200).json({
      success: true,
      message:
        "Courses fetched successfully.",
      data: courses
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Failed to fetch courses."
    });
  }
};

export const getCourseHandler = async (
  req: Request,
  res: Response
) => {
  try {
    const course =
      await getCourseById(
        req.params.courseId as string
      );

    return res.status(200).json({
      success: true,
      message:
        "Course fetched successfully.",
      data: course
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

export const updateCourseHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const course =
        await updateCourse(
          req.params.courseId as string,
          req.body
        );

      return res.status(200).json({
        success: true,
        message:
          "Course updated successfully.",
        data: course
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

export const publishCourseHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const course =
        await publishCourse(
          req.params.courseId as string
        );

      return res.status(200).json({
        success: true,
        message:
          "Course published successfully.",
        data: course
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

export const deleteCourseHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      await deleteCourse(
        req.params.courseId as string
      );

      return res.status(200).json({
        success: true,
        message:
          "Course deleted successfully."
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