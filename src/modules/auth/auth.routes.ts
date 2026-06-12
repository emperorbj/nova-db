import {Router} from 'express'; 
import { forgotPasswordHandler, getCurrentUser, login, logout, refresh, register, resendVerification, resetPasswordHandler, verifyEmailHandler } from './auth.controller.ts';
import { authenticate } from '../../middlewares/auth.middleware.ts';

const router = Router();

router.post(
  '/register', 
  register
);

router.post("/login", login);

router.post(
  "/verify-email",
  verifyEmailHandler
);

router.post(
  "/resend-verification",
  resendVerification
);

router.post(
  "/logout",
  authenticate,
  logout
);

router.post(
  "/forgot-password",
  forgotPasswordHandler
);

router.post(
  "/reset-password",
  resetPasswordHandler
);

router.post(
  "/refresh",
  refresh
);

router.get(
  "/me",
  authenticate,
  getCurrentUser
);




export default router;