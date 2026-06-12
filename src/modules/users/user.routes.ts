import { Router } from "express";

import { authenticate } from "../../middlewares/auth.middleware.ts";
import { authorize } from "../../middlewares/role.middleware.ts";

import {
  getUsers,
  getUser,
  updateUserRole,
  deleteUser
} from "./user.controller.ts";

const router = Router();

router.get(
  "/",
  authenticate,
  authorize("admin"),
  getUsers
);

router.get(
  "/:userId",
  authenticate,
  authorize("admin"),
  getUser
);

router.patch(
  "/:userId/role",
  authenticate,
  authorize("admin"),
  updateUserRole
);

router.delete(
  "/:userId",
  authenticate,
  authorize("admin"),
  deleteUser
);

export default router;