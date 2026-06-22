import { User } from "../users/user.model.ts";
import { Enrollment } from "../enrollments/enrollment.model.ts";
import { Progress } from "../progress/progress.model.ts";

export const getUserProfile = async (userId: string) => {
  const user = await User.findById(userId).select(
    "-password -refreshToken -verificationToken -verificationTokenExpiresAt -resetPasswordToken -resetPasswordExpiresAt"
  );

  if (!user) {
    throw { statusCode: 404, message: "User not found." };
  }

  const enrollments = await Enrollment.find({ userId })
    .populate("courseId", "title description thumbnail level")
    .sort({ createdAt: -1 });

  const courseIds = enrollments.map((e) => e.courseId);

  const progressRecords = await Progress.find({
    userId,
    courseId: { $in: courseIds }
  }).select("courseId completionPercentage completedTopics quizScore isCompleted");

  const progressMap = new Map(
    progressRecords.map((p) => [p.courseId.toString(), p])
  );

  const coursesWithProgress = enrollments.map((enrollment) => {
    const course = enrollment.courseId as any;
    const progress = progressMap.get(course._id.toString()) ?? null;

    return {
      course: {
        id: course._id,
        title: course.title,
        description: course.description,
        thumbnail: course.thumbnail,
        level: course.level,
        category: course.category,
        tags: course.tags
      },
      enrolledAt: (enrollment as any).createdAt,
      progress: progress
        ? {
            completionPercentage: progress.completionPercentage,
            completedTopicsCount: progress.completedTopics.length,
            quizScore: progress.quizScore,
            isCompleted: progress.isCompleted
          }
        : null
    };
  });

  const totalEnrolled = enrollments.length;
  const totalCompleted = progressRecords.filter((p) => p.isCompleted).length;
  const averageCompletion =
    progressRecords.length > 0
      ? Math.round(
          progressRecords.reduce((sum, p) => sum + p.completionPercentage, 0) /
            progressRecords.length
        )
      : 0;

  return {
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      isVerified: user.isVerified,
      createdAt: (user as any).createdAt
    },
    stats: {
      totalEnrolled,
      totalCompleted,
      averageCompletion
    },
    courses: coursesWithProgress
  };
};