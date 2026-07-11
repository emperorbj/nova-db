import { openai } from "../../configs/openai.ts";

export const generateJsonResponse = async (prompt: string) => {
  const completion = await openai.chat.completions.create({
    model: process.env.OPENAI_TEXT_MODEL || "gpt-5.2",
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content: "You always respond with valid JSON only. No markdown, no commentary."
      },
      { role: "user", content: prompt }
    ]
  });

  const text = completion.choices[0]?.message?.content;

  if (!text) {
    throw new Error("No response returned from OpenAI");
  }

  return JSON.parse(text);
};