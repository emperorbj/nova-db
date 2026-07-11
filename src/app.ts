import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import authRoutes from "./modules/auth/auth.routes.ts";
import userRoutes from "./modules/users/user.routes.ts";
import courseRoutes from "./modules/courses/course.routes.ts";
import moduleRoutes from "./modules/courses/course-modules/module.routes.ts";
import topicRoutes from "./modules/topics/topic.routes.ts";
import quizRoutes from "./modules/quiz/quiz.routes.ts";
import enrollmentRoutes from "./modules/enrollments/enrollment.routes.ts";
import progressRoutes from "./modules/progress/progress.routes.ts";
import quizAttemptRoutes from "./modules/quiz-attempts/quizAttempt.routes.ts";
import uploadRoutes from "./modules/upload/upload.routes.ts";
import chatRoutes from "./modules/chat/chat.routes.ts";
import aiRoutes from "./modules/ai/ai.routes.ts";
import profileRouter from "./modules/profile/profile.route.ts";
import executeRoutes from "./modules/execute/execute.route.ts";

const app = express();

app.use(express.json());

app.use(cors());

app.use(helmet());

app.use(morgan("dev"));

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/admin/users",userRoutes);
app.use("/api/v1/courses",courseRoutes);
app.use("/api/v1",moduleRoutes);
app.use("/api/v1",topicRoutes);
app.use("/api/v1",quizRoutes);
app.use("/api/v1",enrollmentRoutes);
app.use("/api/v1",progressRoutes);
app.use("/api/v1",quizAttemptRoutes);
app.use("/api/v1",uploadRoutes);
app.use("/api/v1/chat",chatRoutes);
app.use("/api/v1/ai",aiRoutes);
app.use("/api/v1", profileRouter);
app.use("/api/v1/execute", executeRoutes);

export default app;