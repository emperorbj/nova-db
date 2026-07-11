export const JUDGE0_BASE_URL = "https://ce.judge0.com";

export const JUDGE0_LANGUAGE_IDS: Record<string, number> = {
  javascript: 63,
  typescript: 74,
  python: 71,
  java: 62,
  c: 50,
  cpp: 54,
  "c++": 54,
  csharp: 51,
  "c#": 51,
  php: 68,
  ruby: 72,
  go: 60,
  rust: 73,
};

export const judge0Headers = () => ({
  "Content-Type": "application/json",
});