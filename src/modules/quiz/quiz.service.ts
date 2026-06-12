import mongoose from "mongoose";

import { Course } from "../courses/course.model.ts";

import { Quiz } from "./quiz.model.ts";


export const createQuiz = async (
  courseId: string,
  payload: any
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

  const existingQuiz =
    await Quiz.findOne({
      courseId
    });

  if (existingQuiz) {
    throw {
      statusCode: 409,
      message:
        "This course already has a final quiz."
    };
  }

  return Quiz.create({
    ...payload,
    courseId
  });
};

export const getQuizByCourse =
  async (
    courseId: string
  ) => {
    const quiz =
      await Quiz.findOne({
        courseId
      });

    if (!quiz) {
      throw {
        statusCode: 404,
        message:
          "Quiz not found."
      };
    }

    return quiz;
  };


  export const getQuizById =
  async (
    quizId: string
  ) => {
    const quiz =
      await Quiz.findById(
        quizId
      ).populate(
        "courseId",
        "title"
      );

    if (!quiz) {
      throw {
        statusCode: 404,
        message:
          "Quiz not found."
      };
    }

    return quiz;
  };


  export const updateQuiz =
  async (
    quizId: string,
    payload: any
  ) => {
    const quiz =
      await Quiz.findByIdAndUpdate(
        quizId,
        payload,
        {
          new: true,
          runValidators: true
        }
      );

    if (!quiz) {
      throw {
        statusCode: 404,
        message:
          "Quiz not found."
      };
    }

    return quiz;
  };


  export const deleteQuiz =
  async (
    quizId: string
  ) => {
    const quiz =
      await Quiz.findById(
        quizId
      );

    if (!quiz) {
      throw {
        statusCode: 404,
        message:
          "Quiz not found."
      };
    }

    await Quiz.findByIdAndDelete(
      quizId
    );

    return true;
  };