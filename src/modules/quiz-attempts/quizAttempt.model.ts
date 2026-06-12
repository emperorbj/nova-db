import {
  Schema,
  model,
  Types
} from "mongoose";

export interface IQuizAttempt {
  userId: Types.ObjectId;

  quizId: Types.ObjectId;

  courseId: Types.ObjectId;

  answers: string[];

  score: number;

  passed: boolean;
}

const quizAttemptSchema =
  new Schema<IQuizAttempt>(
    {
      userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
      },

      quizId: {
        type: Schema.Types.ObjectId,
        ref: "Quiz",
        required: true
      },

      courseId: {
        type: Schema.Types.ObjectId,
        ref: "Course",
        required: true
      },

      answers: {
        type: [String],
        default: []
      },

      score: {
        type: Number,
        default: 0
      },

      passed: {
        type: Boolean,
        default: false
      }
    },
    {
      timestamps: true
    }
  );

export const QuizAttempt =
  model<IQuizAttempt>(
    "QuizAttempt",
    quizAttemptSchema
  );