import type { Request, Response } from "express";
import { executeCode } from "./execute.service.ts";

export const executeCodeHandler = async (req: Request, res: Response) => {
  try {
    const { language, code, stdin } = req.body;

    if (!language || !code) {
      return res.status(400).json({
        success: false,
        message: "language and code are required."
      });
    }

    const result = await executeCode(language, code, stdin);

    return res.status(200).json({
      success: true,
      message: "Code executed.",
      data: result
    });
  } catch (error: any) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Execution failed."
    });
  }
};