import {
  Schema,
  model,
  Types
} from "mongoose";

export interface ICourseModule {
  title: string;
  description?: string;
  order: number;
  courseId: Types.ObjectId;
}

const moduleSchema = new Schema<ICourseModule>(
    {
      title: {
        type: String,
        required: true,
        trim: true
      },

      description: {
        type: String
      },

      order: {
        type: Number,
        required: true
      },

      courseId: {
        type: Schema.Types.ObjectId,
        ref: "Course",
        required: true
      }
    },
    {
      timestamps: true
    }
  );

moduleSchema.index(
  {
    courseId: 1,
    order: 1
  },
  {
    unique: true
  }
);

export const CourseModule =
  model<ICourseModule>(
    "CourseModule",
    moduleSchema
  );