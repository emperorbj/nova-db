import type { Request, Response } from "express";

import {
  getAllUsers,
  getSingleUser,
  changeUserRole,
  removeUser
} from "./user.service.ts";

export const getUsers = async (
  req: Request,
  res: Response
) => {
  try {
    const page =
      Number(req.query.page) || 1;

    const limit =
      Number(req.query.limit) || 20;

    const users =
      await getAllUsers(
        page,
        limit
      );

    return res.status(200).json({
      success: true,
      message:
        "Users fetched successfully.",
      data: users
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Failed to fetch users."
    });
  }
};

export const getUser = async (
  req: Request,
  res: Response
) => {
  try {
    const user =
      await getSingleUser(
        req.params.userId as string
      );

    return res.status(200).json({
      success: true,
      message:
        "User fetched successfully.",
      data: user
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

export const updateUserRole =
  async (
    req: any,
    res: Response
  ) => {
    try {
      const { role } = req.body;

      const user =
        await changeUserRole(
          req.params.userId,
          role,
          req.user.userId
        );

      return res.status(200).json({
        success: true,
        message:
          "User role updated successfully.",
        data: user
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

export const deleteUser =
  async (
    req: any,
    res: Response
  ) => {
    try {
      await removeUser(
        req.params.userId,
        req.user.userId
      );

      return res.status(200).json({
        success: true,
        message:
          "User deleted successfully."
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