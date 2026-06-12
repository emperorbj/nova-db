export const buildTopicPrompt =
  (
    courseTitle: string,
    moduleTitle: string,
    topicTitle: string
  ) => `
You are an expert educator.

Generate lesson content.

Course:
${courseTitle}

Module:
${moduleTitle}

Topic:
${topicTitle}

Return ONLY valid JSON.

{
  "blocks": [
    {
      "type": "heading",
      "content": ""
    },
    {
      "type": "paragraph",
      "content": ""
    }
  ]
}
`;