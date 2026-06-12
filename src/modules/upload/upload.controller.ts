import type { Request, Response } from "express";

import { uploadToCloudinary } from "../../utils/cloudinaryUpload.ts";

export const uploadImageHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      if (!req.file) {
        return res
          .status(400)
          .json({
            success: false,
            message:
              "Image file is required."
          });
      }

      const result: any =
        await uploadToCloudinary(
          req.file.buffer,
          "lms/images",
          "image"
        );

      return res.status(200).json({
        success: true,
        message:
          "Image uploaded successfully.",
        data: {
          url:
            result.secure_url,

          publicId:
            result.public_id
        }
      });
    } catch {
      return res
        .status(500)
        .json({
          success: false,
          message:
            "Failed to upload image."
        });
    }
  };

export const uploadVideoHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      if (!req.file) {
        return res
          .status(400)
          .json({
            success: false,
            message:
              "Video file is required."
          });
      }

      const result: any =
        await uploadToCloudinary(
          req.file.buffer,
          "lms/videos",
          "video"
        );

      return res.status(200).json({
        success: true,
        message:
          "Video uploaded successfully.",
        data: {
          url:
            result.secure_url,

          publicId:
            result.public_id
        }
      });
    } catch {
      return res
        .status(500)
        .json({
          success: false,
          message:
            "Failed to upload video."
        });
    }
  };