import {
  generateCourseOutline,
  generateTopicContent,
  generateQuiz,
  generateImage
} from "./ai.service.ts";

export const generateCourseOutlineHandler =
  async (
    req: any,
    res: any
  ) => {
    try {
      const result =
        await generateCourseOutline(
          req.body.title
        );

      return res.status(200).json({
        success: true,
        data: result
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message:
          error.message
      });
    }
  };

export const generateTopicContentHandler =
  async (
    req: any,
    res: any
  ) => {
    try {
      const result =
        await generateTopicContent(
          req.body.courseTitle,
          req.body.moduleTitle,
          req.body.topicTitle
        );

      return res.status(200).json({
        success: true,
        data: result
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message:
          error.message
      });
    }
  };

export const generateQuizHandler =
  async (
    req: any,
    res: any
  ) => {
    try {
      const result =
        await generateQuiz(
          req.body.courseTitle
        );

      return res.status(200).json({
        success: true,
        data: result
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message:
          error.message
      });
    }
  };

export const generateImageHandler =
  async (
    req: any,
    res: any
  ) => {
    try {
      const result =
        await generateImage(
          req.body.prompt
        );

      return res.status(200).json({
        success: true,
        message:
          "Image generated successfully.",
        data: result
      });
    } catch (error: any) {
      return res.status(500).json({
        success: false,
        message:
          error.message
      });
    }
  };