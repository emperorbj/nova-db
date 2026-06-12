import type { Request, Response } from "express";

import {
  createModule,
  getModulesByCourse,
  getModuleById,
  updateModule,
  deleteModule
} from "./module.service.ts";

export const createModuleHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const module =
        await createModule(
          req.params.courseId as string,
          req.body
        );

      return res.status(201).json({
        success: true,
        message:
          "Module created successfully.",
        data: module
      });
    } catch (error: any) {
      return res
        .status(error.statusCode || 500)
        .json({
          success: false,
          message:
            error.message ||
            "Failed to create module."
        });
    }
  };

export const getModulesHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const modules =
        await getModulesByCourse(
          req.params.courseId as string
        );

      return res.status(200).json({
        success: true,
        message:
          "Modules fetched successfully.",
        data: modules
      });
    } catch (error: any) {
      return res
        .status(error.statusCode || 500)
        .json({
          success: false,
          message:
            error.message ||
            "Failed to fetch modules."
        });
    }
  };

export const getModuleHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const module =
        await getModuleById(
          req.params.moduleId as string
        );

      return res.status(200).json({
        success: true,
        message:
          "Module fetched successfully.",
        data: module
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

export const updateModuleHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const module =
        await updateModule(
          req.params.moduleId as string,
          req.body
        );

      return res.status(200).json({
        success: true,
        message:
          "Module updated successfully.",
        data: module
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

export const deleteModuleHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      await deleteModule(
        req.params.moduleId as string
      );

      return res.status(200).json({
        success: true,
        message:
          "Module deleted successfully."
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