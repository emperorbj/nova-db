import {
  Schema,
  model,
  Types
} from "mongoose";

export const BlockType = {
  HEADING : "heading",
  PARAGRAPH : "paragraph",
  BULLET_LIST : "bullet-list",
  NUMBERED_LIST : "numbered-list",
  CODE : "code",
  IMAGE : "image",
  VIDEO : "video",
  YOUTUBE : "youtube",
  QUOTE : "quote",
  TIP : "tip",
  WARNING : "warning",
  DIVIDER : "divider"
} as const;

export type BlockTypeType =
  typeof BlockType[keyof typeof BlockType];



export interface IBlock {
  title?: string;
  type: BlockTypeType;
  content?: string;
  language?: string;
  executable?: boolean;
  url?: string;
  publicId?: string;
  thumbnail?: string;
  caption?: string;
}


const blockSchema = new Schema(
  {
    title: {
      type: String
    },
    type: {
      type: String,
      enum: Object.values(BlockType),
      required: true
    },

    content: {
      type: String
    },

    language: {
      type: String
    },

    executable: {
      type: Boolean,
      default: false
    },


    url: {
      type: String
    },

    publicId: {
  type: String
},

    thumbnail: {
      type: String
    },

    caption: {
      type: String
    }
  },
  {
    _id: false
  }
);

export interface ITopic {
  title: string;

  moduleId: Types.ObjectId;

  order: number;

  estimatedDuration?: number;

  blocks: IBlock[];
}

const topicSchema =
  new Schema<ITopic>(
    {
      title: {
        type: String,
        required: true
      },

      moduleId: {
        type: Schema.Types.ObjectId,
        ref: "CourseModule",
        required: true
      },

      order: {
        type: Number,
        required: true
      },

      estimatedDuration: {
        type: Number,
        default: 0
      },

      blocks: {
        type: [blockSchema],
        default: []
      }
    },
    {
      timestamps: true
    }
  );

topicSchema.index(
  {
    moduleId: 1,
    order: 1
  },
  {
    unique: true
  }
);

export const Topic =
  model<ITopic>(
    "Topic",
    topicSchema
  );