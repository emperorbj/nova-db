import mongoose from "mongoose";

import { Progress } from "./progress.model.ts";
import { Topic } from "../topics/topic.model.ts";
import { CourseModule } from "../../modules/courses/course-modules/module.model.ts";

export const getCourseProgress =
  async (
    userId: string,
    courseId: string
  ) => {
    const progress =
      await Progress.findOne({
        userId,
        courseId
      })
        .populate(
          "completedTopics",
          "title order"
        )
        .populate(
          "courseId",
          "title"
        );

    if (!progress) {
      throw {
        statusCode: 404,
        message:
          "Progress record not found."
      };
    }

    return progress;
  };

export const completeTopic =
  async (
    userId: string,
    topicId: string
  ) => {
    if (
      !mongoose.Types.ObjectId.isValid(
        topicId
      )
    ) {
      throw {
        statusCode: 400,
        message:
          "Invalid topic id."
      };
    }

    const topic =
      await Topic.findById(topicId);

    if (!topic) {
      throw {
        statusCode: 404,
        message:
          "Topic not found."
      };
    }

    const module =
      await CourseModule.findById(
        topic.moduleId
      );

    if (!module) {
      throw {
        statusCode: 404,
        message:
          "Module not found."
      };
    }

    const progress =
      await Progress.findOne({
        userId,
        courseId:
          module.courseId
      });

    if (!progress) {
      throw {
        statusCode: 404,
        message:
          "You are not enrolled in this course."
      };
    }

    const alreadyCompleted =
      progress.completedTopics.some(
        (id) =>
          id.toString() === topicId
      );

    if (!alreadyCompleted) {
      progress.completedTopics.push(
        topic._id
      );
    }

    const moduleIds =
      await CourseModule.find({
        courseId:
          module.courseId
      }).distinct("_id");

    const totalTopics =
      await Topic.countDocuments({
        moduleId: {
          $in: moduleIds
        }
      });

    const completedCount =
      progress.completedTopics.length;

    progress.completionPercentage =
      totalTopics === 0
        ? 0
        : Math.round(
            (completedCount /
              totalTopics) *
              100
          );

    await progress.save();

    return progress;
  };