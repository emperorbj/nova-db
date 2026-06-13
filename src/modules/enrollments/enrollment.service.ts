import mongoose from "mongoose";

import { Course } from "../courses/course.model.ts";
import { Progress } from "../progress/progress.model.ts";

import { Enrollment } from "./enrollment.model.ts";

export const enrollInCourse = async (
  userId: string,
  courseId: string
) => {
  if (
    !mongoose.Types.ObjectId.isValid(
      courseId
    )
  ) {
    throw {
      statusCode: 400,
      message: "Invalid course id."
    };
  }

  const course =
    await Course.findById(courseId);

  if (!course) {
    throw {
      statusCode: 404,
      message: "Course not found."
    };
  }

  const existingEnrollment =
    await Enrollment.findOne({
      userId,
      courseId
    });

  if (existingEnrollment) {
    throw {
      statusCode: 409,
      message:
        "You are already enrolled in this course."
    };
  }

  const enrollment =
    await Enrollment.create({
      userId,
      courseId
    });

  await Progress.create({
    userId,
    courseId,
    completedTopics: [],
    completionPercentage: 0,
    quizScore: 0,
    isCompleted: false
  });

  return enrollment;
};

export const getMyEnrollments =
  async (userId: string) => {
    return Enrollment.find({
      userId
    })
      .populate(
        "courseId",
        "title description thumbnail level category tags"
      )
      .sort({
        createdAt: -1
      });
  };

export const getEnrollmentByCourse =
  async (
    userId: string,
    courseId: string
  ) => {
    const enrollment =
      await Enrollment.findOne({
        userId,
        courseId
      }).populate("courseId");

    if (!enrollment) {
      throw {
        statusCode: 404,
        message:
          "Enrollment not found."
      };
    }

    return enrollment;
  };