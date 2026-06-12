import {
  Schema,
  model,
  Types
} from "mongoose";

export interface IConversation {
  learnerId: Types.ObjectId;

  adminId?: Types.ObjectId;

  lastMessage?: string;
}

const conversationSchema =
  new Schema<IConversation>(
    {
      learnerId: {
        type:
          Schema.Types.ObjectId,
        ref: "User",
        required: true
      },

      adminId: {
        type:
          Schema.Types.ObjectId,
        ref: "User"
      },

      lastMessage: {
        type: String
      }
    },
    {
      timestamps: true
    }
  );

export const Conversation =
  model<IConversation>(
    "Conversation",
    conversationSchema
  );