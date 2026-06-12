import {
  Schema,
  model,
  Types
} from "mongoose";

const questionSchema = new Schema(
  {
    question: {
      type: String,
      required: true,
      trim: true
    },

    options: {
      type: [String],
      required: true,

      validate: {
        validator: (options: string[]) =>
          options.length >= 2,
        message:
          "Question must have at least 2 options."
      }
    },

    correctAnswer: {
      type: String,
      required: true
    }
  },
  {
    _id: false
  }
);

export interface IQuiz {
  title: string;

  courseId: Types.ObjectId;

  questions: {
    question: string;
    options: string[];
    correctAnswer: string;
  }[];
}

const quizSchema = new Schema<IQuiz>(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    courseId: {
      type: Schema.Types.ObjectId,
      ref: "Course",
      required: true,
      unique: true
    },

    questions: {
      type: [questionSchema],
      default: []
    }
  },
  {
    timestamps: true
  }
);

export const Quiz = model<IQuiz>(
  "Quiz",
  quizSchema
);