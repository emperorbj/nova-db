import mongoose from "mongoose";

import { Topic } from "./topic.model.ts";

import { CourseModule } from "../courses/course-modules/module.model.ts";

export const createTopic = async (moduleId: string,payload: any) => {
  if (
    !mongoose.Types.ObjectId.isValid(
      moduleId
    )
  ) {
    throw {
      statusCode: 400,
      message:
        "Invalid module id."
    };
  }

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

  const existingTopic =
    await Topic.findOne({
      moduleId,
      order: payload.order
    });

  if (existingTopic) {
    throw {
      statusCode: 409,
      message:
        "Topic order already exists."
    };
  }

  return Topic.create({
    ...payload,
    moduleId
  });
};

export const getTopicsByModule =
  async (moduleId: string) => {
    return Topic.find({
      moduleId
    })
    .populate(
        "moduleId",
        "title"
      )
    .sort({
      order: 1
    });
  };


  export const getTopicById =
  async (
    topicId: string
  ) => {
    const topic =
      await Topic.findById(
        topicId
      ).populate(
        "moduleId",
        "title courseId"
      );

    if (!topic) {
      throw {
        statusCode: 404,
        message:
          "Topic not found."
      };
    }

    return topic;
  };


  export const updateTopic =
  async (
    topicId: string,
    payload: any
  ) => {
    const topic =
      await Topic.findByIdAndUpdate(
        topicId,
        payload,
        {
          new: true
        }
      );

    if (!topic) {
      throw {
        statusCode: 404,
        message:
          "Topic not found."
      };
    }

    return topic;
  };

  export const deleteTopic =
  async (
    topicId: string
  ) => {
    const topic =
      await Topic.findById(
        topicId
      );

    if (!topic) {
      throw {
        statusCode: 404,
        message:
          "Topic not found."
      };
    }

    await Topic.findByIdAndDelete(
      topicId
    );

    return true;
  };