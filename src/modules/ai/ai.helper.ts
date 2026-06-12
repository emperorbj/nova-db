import { openai } from "../../configs/openai.ts";

export const generateJsonResponse = async (
  prompt: string
) => {
  const response =
    await openai.responses.create({
      model: "gpt-5",
      input: prompt
    });

  const content =
    response.output_text;

  return JSON.parse(content);
};