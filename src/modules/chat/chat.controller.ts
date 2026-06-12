import { createConversation, getMessages, sendMessage } from "./chat.service.ts";

export const startChatHandler =
  async (
    req: any,
    res: any
  ) => {
    try {
      const conversation =
        await createConversation(
          req.user.userId
        );

      return res.status(201).json({
        success: true,
        data: conversation
      });
    } catch {
      return res.status(500).json({
        success: false,
        message:
          "Failed to start chat."
      });
    }
  };


  export const sendMessageHandler =
  async (
    req: any,
    res: any
  ) => {
    try {
      const message =
        await sendMessage(
          req.params.conversationId,
          req.user.userId,
          req.body.message
        );

      return res.status(201).json({
        success: true,
        data: message
      });
    } catch {
      return res.status(500).json({
        success: false,
        message:
          "Failed to send message."
      });
    }
  };


  export const getMessagesHandler =
  async (
    req: any,
    res: any
  ) => {
    try {
      const messages =
        await getMessages(
          req.params.conversationId
        );

      return res.status(200).json({
        success: true,
        data: messages
      });
    } catch {
      return res.status(500).json({
        success: false,
        message:
          "Failed to fetch messages."
      });
    }
  };