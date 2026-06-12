import {
  Schema,
  model,
  Types
} from "mongoose";

export interface IEnrollment {
  userId: Types.ObjectId;
  courseId: Types.ObjectId;
}

const enrollmentSchema =
  new Schema<IEnrollment>(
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
      }
    },
    {
      timestamps: true
    }
  );

enrollmentSchema.index(
  {
    userId: 1,
    courseId: 1
  },
  {
    unique: true
  }
);

export const Enrollment =
  model<IEnrollment>(
    "Enrollment",
    enrollmentSchema
  );