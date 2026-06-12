import {
  Schema,
  model,
  Types
} from "mongoose";

export interface IProgress {
  userId: Types.ObjectId;

  courseId: Types.ObjectId;

  completedTopics: Types.ObjectId[];

  completionPercentage: number;

  quizScore: number;

  isCompleted: boolean;
}

const progressSchema =
  new Schema<IProgress>(
    {
      userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
      },

      courseId: {
        type: Schema.Types.ObjectId,
        ref: "Course",
        required: true
      },

     completedTopics: {
        type: [
            {
            type: Schema.Types.ObjectId,
            ref: "Topic"
            }
        ],
        default: []
        },

      completionPercentage: {
        type: Number,
        default: 0
      },

      quizScore: {
        type: Number,
        default: 0
      },

      isCompleted: {
        type: Boolean,
        default: false
      }
    },
    {
      timestamps: true
    }
  );

  progressSchema.index(
  {
    userId: 1,
    courseId: 1
  },
  {
    unique: true
  }
);

export const Progress =
  model<IProgress>(
    "Progress",
    progressSchema
  );