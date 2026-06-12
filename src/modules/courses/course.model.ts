import { Schema, model, Types } from "mongoose";

export const CourseStatus ={
  DRAFT : "draft",
  PUBLISHED : "published"
} as const;

export type CourseStatusType =
  typeof CourseStatus[keyof typeof CourseStatus];

interface IThumbnail {
  url: string;
  publicId: string;
}
export interface ICourse {
  title: string;
  slug: string;
  description: string;
  thumbnail?: IThumbnail;
  category: string;
  tags: string[];
  status: CourseStatusType;
  createdBy: Types.ObjectId;
}

const courseSchema = new Schema<ICourse>(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    slug: {
      type: String,
      required: true,
      unique: true
    },

    description: {
      type: String,
      required: true
    },

    thumbnail: {
  url: {
    type: String
  },

  publicId: {
    type: String
  }
},

    category: {
      type: String,
      required: true
    },

    tags: {
      type: [String],
      default: []
    },

    status: {
      type: String,
      enum: Object.values(CourseStatus),
      default: CourseStatus.DRAFT
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  {
    timestamps: true
  }
);

export const Course = model<ICourse>(
  "Course",
  courseSchema
);