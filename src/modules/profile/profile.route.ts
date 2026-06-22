import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware.ts";
import { getProfileHandler } from "./profile.controller.ts";

const router = Router();

router.get("/profile", authenticate, getProfileHandler);

export default router;