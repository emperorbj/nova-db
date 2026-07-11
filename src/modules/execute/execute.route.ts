import { Router } from "express";
import { authenticate } from "../../middlewares/auth.middleware.ts";
import { executeCodeHandler } from "./execute.controller.ts";

const router = Router();

router.post("/", authenticate, executeCodeHandler);

export default router;