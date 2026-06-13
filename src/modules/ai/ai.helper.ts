import { gemini }
from "../../configs/gemini.ts";

export const generateJsonResponse =
  async (
    prompt: string
  ) => {

    const response =
      await gemini.models.generateContent({
        model:
          "gemini-2.5-flash",

        contents: prompt,

        config: {
          responseMimeType:
            "application/json"
        }
      });

    const text =
      response.text;

    if (!text) {
      throw new Error(
        "No response returned from Gemini"
      );
    }

    return JSON.parse(
      text
    );
  };