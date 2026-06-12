import {
  Schema,
  model,
  Types
} from "mongoose";

export interface IMessage {
  conversationId: Types.ObjectId;

  senderId: Types.ObjectId;

  message: string;

  isRead: boolean;
}

const messageSchema =
  new Schema<IMessage>(
    {
      conversationId: {
        type:
          Schema.Types.ObjectId,
        ref: "Conversation",
        required: true
      },

      senderId: {
        type:
          Schema.Types.ObjectId,
        ref: "User",
        required: true
      },

      message: {
        type: String,
        required: true
      },

      isRead: {
        type: Boolean,
        default: false
      }
    },
    {
      timestamps: true
    }
  );

export const Message =
  model<IMessage>(
    "Message",
    messageSchema
  );