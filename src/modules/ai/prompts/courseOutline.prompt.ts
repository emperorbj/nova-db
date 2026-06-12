export const buildCourseOutlinePrompt =
  (title: string) => `
You are an expert technical course creator.

Generate a course outline.

Course Title:
${title}

Return ONLY valid JSON.

{
  "modules": [
    {
      "title": "",
      "topics": [
        ""
      ]
    }
  ]
}
`;