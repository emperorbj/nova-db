import { openai }
from "../../configs/openai.ts";

import { generateJsonResponse }
from "./ai.helper.ts";

import { uploadAiImage }
from "../../utils/uploadAiImage.ts";

export const generateCourseOutline =
  async (
    title: string
  ) => {
    const prompt = `
Generate a technical course outline.

Course Title:
${title}

Return ONLY JSON.

{
  "modules": [
    {
      "title": "",
      "topics": [""]
    }
  ]
}
`;

    return generateJsonResponse(
      prompt
    );
  };

export const generateTopicContent =
  async (
    courseTitle: string,
    moduleTitle: string,
    topicTitle: string
  ) => {
    const prompt = `
You are an expert educator.

Generate lesson content.

Course:
${courseTitle}

Module:
${moduleTitle}

Topic:
${topicTitle}

Allowed block types:

heading
paragraph
bullet-list
code
tip
warning

Return ONLY JSON.

{
  "blocks": []
}
`;

    return generateJsonResponse(
      prompt
    );
  };

export const generateQuiz =
  async (
    courseTitle: string
  ) => {
    const prompt = `
Generate 10 multiple choice questions.

Course:
${courseTitle}

Return ONLY JSON.

{
  "questions": [
    {
      "question": "",
      "options": [],
      "correctAnswer": ""
    }
  ]
}
`;

    return generateJsonResponse(
      prompt
    );
  };

export const generateImage =
  async (
    prompt: string
  ) => {
    const image =
      await openai.images.generate({
        model: "gpt-image-1",
        prompt,
        size: "1024x1024"
      });

    const base64 =
      image.data?.[0]
        ?.b64_json;

    if (!base64) {
      throw new Error(
        "Failed to generate image."
      );
    }

    const buffer =
      Buffer.from(
        base64,
        "base64"
      );

    const uploaded: any =
      await uploadAiImage(
        buffer
      );

    return {
      url:
        uploaded.secure_url,

      publicId:
        uploaded.public_id
    };
  };