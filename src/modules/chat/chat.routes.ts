import { Router } from "express";

import {
  startChatHandler,
  sendMessageHandler,
  getMessagesHandler
} from "./chat.controller.ts";

import {
  authenticate
} from "../../middlewares/auth.middleware.ts";

const router = Router();

router.post(
  "/start",
  authenticate,
  startChatHandler
);

router.post(
  "/:conversationId/messages",
  authenticate,
  sendMessageHandler
);

router.get(
  "/:conversationId/messages",
  authenticate,
  getMessagesHandler
);

export default router;