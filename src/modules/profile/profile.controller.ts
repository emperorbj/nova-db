import type { Request, Response } from "express";
import { getUserProfile } from "./profile.service.ts";

export const getProfileHandler = async (req: Request, res: Response) => {
  try {
    const profile = await getUserProfile(req.user.userId);

    return res.status(200).json({
      success: true,
      message: "Profile fetched successfully.",
      data: profile
    });
  } catch (error: any) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Failed to fetch profile."
    });
  }
};