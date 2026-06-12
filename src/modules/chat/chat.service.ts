import {
  Conversation
} from "./conversation.model.ts";

export const createConversation =
  async (
    learnerId: string
  ) => {
    const existing =
      await Conversation.findOne({
        learnerId
      });

    if (existing) {
      return existing;
    }

    return Conversation.create({
      learnerId
    });
  };



  import {
  Message
} from "./message.model.ts";

export const sendMessage =
  async (
    conversationId: string,
    senderId: string,
    message: string
  ) => {
    const newMessage =
      await Message.create({
        conversationId,
        senderId,
        message
      });

    await Conversation.findByIdAndUpdate(
      conversationId,
      {
        lastMessage:
          message
      }
    );

    return newMessage;
  };



  export const getMessages =
  async (
    conversationId: string
  ) => {
    return Message.find({
      conversationId
    })
      .populate(
        "senderId",
        "fullName role"
      )
      .sort({
        createdAt: 1
      });
  };