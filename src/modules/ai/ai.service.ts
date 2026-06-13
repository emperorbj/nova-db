import { gemini }
from "../../configs/gemini.ts";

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

export const generateImage = async (
  prompt: string
) => {

  const response =
    await gemini.models.generateContent({
      model:
        "gemini-2.5-flash-image",
      contents: prompt,
    });

  for (const part of
    response.candidates?.[0]
      ?.content?.parts || []) {

    if (part.inlineData?.data) {

      const buffer = Buffer.from(
    part.inlineData.data,
    "base64"
  )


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
    }
  }

  throw new Error(
    "Image generation failed"
  );
};