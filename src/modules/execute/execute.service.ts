import { JUDGE0_BASE_URL, JUDGE0_LANGUAGE_IDS, judge0Headers } from "../../configs/judge0.ts";

interface Judge0Result {
  stdout: string | null;
  stderr: string | null;
  compile_output: string | null;
  status: { id: number; description: string };
  time: string | null;
  memory: number | null;
}

export const executeCode = async (language: string, code: string, stdin?: string) => {
  const languageId = JUDGE0_LANGUAGE_IDS[language.toLowerCase()];

  if (!languageId) {
    throw { statusCode: 400, message: `Unsupported language: ${language}` };
  }

  const response = await fetch(
    `${JUDGE0_BASE_URL}/submissions?base64_encoded=false&wait=true`,
    {
      method: "POST",
      headers: judge0Headers(),
      body: JSON.stringify({
        language_id: languageId,
        source_code: code,
        stdin: stdin ?? ""
      })
    }
  );

  if (!response.ok) {
    throw { statusCode: 502, message: "Code execution service unavailable." };
  }

  const result = (await response.json()) as Judge0Result;

  return {
    stdout: result.stdout,
    stderr: result.stderr,
    compileOutput: result.compile_output,
    status: result.status.description,
    time: result.time,
    memory: result.memory
  };
};