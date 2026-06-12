import mongoose from "mongoose";

import { Course } from "../../courses/course.model.ts";

import { CourseModule } from "./module.model.ts";

export const createModule = async (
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
      message:
        "Invalid course id."
    };
  }

  const course =
    await Course.findById(
      courseId
    );

  if (!course) {
    throw {
      statusCode: 404,
      message:
        "Course not found."
    };
  }

  const existingModule =
  await CourseModule.findOne({
    courseId,
    order: payload.order
  });

if (existingModule) {
  throw {
    statusCode: 409,
    message:
      `Module order ${payload.order} already exists in this course.`
  };
}

  return CourseModule.create({
    ...payload,
    courseId
  });
};


export const getModulesByCourse =
  async (courseId: string) => {
    return CourseModule.find({
      courseId
    }).sort({
      order: 1
    });
  };


  export const getModuleById =
  async (
    moduleId: string
  ) => {
    const module =
      await CourseModule.findById(
        moduleId
      );

    if (!module) {
      throw {
        statusCode: 404,
        message:
          "Module not found."
      };
    }

    return module;
  };


  export const updateModule =
  async (
    moduleId: string,
    payload: any
  ) => {
    const module =
      await CourseModule.findByIdAndUpdate(
        moduleId,
        payload,
        {
          new: true
        }
      );

    if (!module) {
      throw {
        statusCode: 404,
        message:
          "Module not found."
      };
    }

    return module;
  };


  export const deleteModule =
  async (
    moduleId: string
  ) => {
    const module =
      await CourseModule.findById(
        moduleId
      );

    if (!module) {
      throw {
        statusCode: 404,
        message:
          "Module not found."
      };
    }

    await CourseModule.findByIdAndDelete(
      moduleId
    );

    return true;
  };