import type { Request, Response } from "express";

import {
  createTopic,
  getTopicsByModule,
  getTopicById,
  updateTopic,
  deleteTopic
} from "./topic.service.ts";

export const createTopicHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const topic =
        await createTopic(
          req.params.moduleId as string,
          req.body
        );

      return res.status(201).json({
        success: true,
        message:
          "Topic created successfully.",
        data: topic
      });
    } catch (error: any) {
      return res
        .status(error.statusCode || 500)
        .json({
          success: false,
          message:
            error.message ||
            "Failed to create topic."
        });
    }
  };

export const getTopicsHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const topics =
        await getTopicsByModule(
          req.params.moduleId as string
        );

      return res.status(200).json({
        success: true,
        message:
          "Topics fetched successfully.",
        data: topics
      });
    } catch (error: any) {
      return res
        .status(error.statusCode || 500)
        .json({
          success: false,
          message:
            error.message ||
            "Failed to fetch topics."
        });
    }
  };

export const getTopicHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const topic =
        await getTopicById(
          req.params.topicId as string
        );

      return res.status(200).json({
        success: true,
        message:
          "Topic fetched successfully.",
        data: topic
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

export const updateTopicHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const topic =
        await updateTopic(
          req.params.topicId as string,
          req.body
        );

      return res.status(200).json({
        success: true,
        message:
          "Topic updated successfully.",
        data: topic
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

export const deleteTopicHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      await deleteTopic(
        req.params.topicId as string
      );

      return res.status(200).json({
        success: true,
        message:
          "Topic deleted successfully."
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