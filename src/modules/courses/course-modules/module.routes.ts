import { Router } from "express";

import { authenticate } from "../../../middlewares/auth.middleware.ts";
import { authorize } from "../../../middlewares/role.middleware.ts";

import {
  createModuleHandler,
  getModulesHandler,
  getModuleHandler,
  updateModuleHandler,
  deleteModuleHandler
} from "./module.controller.ts";

const router = Router();

router.post(
  "/courses/:courseId/modules",
  authenticate,
  authorize("admin"),
  createModuleHandler
);

router.get(
  "/courses/:courseId/modules",
  authenticate,
  authorize("admin","learner"),
  getModulesHandler
);

router.get(
  "/modules/:moduleId",
  authenticate,
  authorize("admin","learner"),
  getModuleHandler
);

router.patch(
  "/modules/:moduleId",
  authenticate,
  authorize("admin"),
  updateModuleHandler
);

router.delete(
  "/modules/:moduleId",
  authenticate,
  authorize("admin"),
  deleteModuleHandler
);

export default router;