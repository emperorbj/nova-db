import slugify from "slugify";
import mongoose from "mongoose";
import { sendEmail } from "../../utils/sendEmail.ts";
import { coursePublishedTemplate } from "../../utils/emailTemplate.ts";
import { getIO } from "../../configs/socket.ts";

import {
  Course,
  CourseStatus
} from "./course.model.ts";
import { User } from "../users/user.model.ts";

export const createCourse = async (
  payload: any,
  userId: string
) => {
  const slug = slugify(
    payload.title,
    {
      lower: true,
      strict: true
    }
  );

  const existingCourse =
    await Course.findOne({
      slug
    });

  if (existingCourse) {
    throw {
      statusCode: 409,
      message:
        "Course title already exists."
    };
  }

  return Course.create({
    ...payload,

    slug,
  

    status: CourseStatus.DRAFT,

    createdBy: userId
  });
};


export const getCourses = async (
  page: number,
  limit: number
) => {
  const skip = (page - 1) * limit;

  const [courses, total] =
    await Promise.all([
      Course.find()
        .populate(
          "createdBy",
          "fullName email"
        )
        .sort({
          createdAt: -1
        })
        .skip(skip)
        .limit(limit),

      Course.countDocuments()
    ]);

  return {
    courses,

    pagination: {
      page,
      limit,
      total,
      totalPages:
        Math.ceil(total / limit)
    }
  };
};


export const getCourseById =
  async (courseId: string) => {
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
      ).populate(
        "createdBy",
        "fullName email"
      );

    if (!course) {
      throw {
        statusCode: 404,
        message:
          "Course not found."
      };
    }

    return course;
  };


  export const updateCourse =
  async (
    courseId: string,
    payload: any
  ) => {
    if (payload.title) {
  payload.slug = slugify(
    payload.title,
    {
      lower: true,
      strict: true
    }
  );
}
    const course =
      await Course.findByIdAndUpdate(
        courseId,
        payload,
        {
          new: true
        }
      );

    if (!course) {
      throw {
        statusCode: 404,
        message:
          "Course not found."
      };
    }

    return course;
  };

  export const publishCourse =
  async (
    courseId: string
  ) => {
    const course =
      await Course.findByIdAndUpdate(
        courseId,
        {
          status:
            CourseStatus.PUBLISHED
        },
        {
          new: true
        }
      );

    if (!course) {
      throw {
        statusCode: 404,
        message:
          "Course not found."
      };
    }

      const learners =
    await User.find({
      role: "learner",
      isVerified: true
    }).select("email");

  getIO().to("courses").emit("course:published", {
  id: course._id,
  title: course.title,
  description: course.description,
  thumbnail: course.thumbnail,
  category: course.category,
  tags: course.tags,
  publishedAt: new Date()
});

  await Promise.all(
    learners.map((learner: any) =>
      sendEmail({
        to: learner.email,
        subject:
          "New Course Published",
        html:
          coursePublishedTemplate(
            course.title,
            course.description
          )
      })
    )
  );

    return course;
  };


  export const deleteCourse =
  async (
    courseId: string
  ) => {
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

    await Course.findByIdAndDelete(
      courseId
    );

    return true;
  };