export const buildQuizPrompt =
  (courseTitle: string) => `
You are an expert assessment creator.

Generate 10 multiple-choice questions.

Course:
${courseTitle}

Return ONLY valid JSON.

{
  "questions": [
    {
      "question": "",
      "options": [
        "",
        "",
        "",
        ""
      ],
      "correctAnswer": ""
    }
  ]
}
`;