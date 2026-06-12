
export const coursePublishedTemplate = (
  courseTitle: string,
  description: string
) => {
  return `
    <h2>New Course Available 🚀</h2>

    <p>A new course has been published on Nova LMS.</p>

    <h3>${courseTitle}</h3>

    <p>${description}</p>

    <p>
      Login to your account and start learning.
    </p>

    <br />

    <p>Nova LMS Team</p>
  `;
};