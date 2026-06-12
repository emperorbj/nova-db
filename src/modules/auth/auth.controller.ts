import type { Request,Response } from "express";
import { forgotPassword, loginUser, logoutUser, refreshAccessToken, registerUser, 
  resendVerificationEmail, resetPassword, verifyEmail } from "./auth.service.ts";
import { User } from "../users/user.model.ts";


export const register = async (req: Request, res: Response) => {
    try{
        const { fullName, email, password } = req.body;
        if(!fullName || !email || !password){
            return res.status(400).json({
                message: 'Full name, email and password are required'
            })
        }

        const user = await registerUser(fullName, email, password);

        return res.status(201).json({
            message: 'Account created, check your email to verify your account',
            data:user
        });
    }
    catch(error:any){
        return res.status(error.status || 500).json({
            message: error.message || 'Internal Server Error'
        })
    }
}

export const login = async (
  req: Request,
  res: Response
) => {
  try {
    const { email, password } = req.body;

    const data = await loginUser(
      email,
      password
    );

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      data
    });
  } catch (error: any) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message:
        error.message || "Something went wrong."
    });
  }
};

export const logout = async (
  req: any,
  res: Response
) => {
  try {
    await logoutUser(
      req.user.userId
    );

    return res.status(200).json({
      success: true,
      message:
        "Logged out successfully."
    });
  } catch (error: any) {
    return res.status(
      error.statusCode || 500
    ).json({
      success: false,
      message:
        error.message ||
        "Something went wrong."
    });
  }
};

export const forgotPasswordHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const { email } = req.body;

      const token =
        await forgotPassword(email);

      return res.status(200).json({
        success: true,
        message:
          "Password reset token was sent to your email.",
        data: {
          token
        }
      });
    } catch (error: any) {
      return res.status(
        error.statusCode || 500
      ).json({
        success: false,
        message:
          error.message
      });
    }
  };


  export const resetPasswordHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const { token, password } =
        req.body;

      await resetPassword(
        token,
        password
      );

      return res.status(200).json({
        success: true,
        message:
          "Password reset successful."
      });
    } catch (error: any) {
      return res.status(
        error.statusCode || 500
      ).json({
        success: false,
        message:
          error.message
      });
    }
  };


  export const refresh = async (
  req: Request,
  res: Response
) => {
  try {
    const { refreshToken } =
      req.body;

    const accessToken =
      await refreshAccessToken(
        refreshToken
      );

    return res.status(200).json({
      success: true,
      data: {
        accessToken
      }
    });
  } catch (error: any) {
    return res.status(
      error.statusCode || 500
    ).json({
      success: false,
      message:
        error.message
    });
  }
};


  export const getCurrentUser = async (
  req: any,
  res: Response
) => {
  try {
    const user = await User.findById(
      req.user.userId
    ).select("-password");

    return res.status(200).json({
      success: true,
      data: user
    });
  } catch {
    return res.status(500).json({
      success: false,
      message: "Unable to fetch user."
    });
  }
};


export const verifyEmailHandler =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const { token } = req.body;

      await verifyEmail(token);

      return res.status(200).json({
        success: true,
        message:
          "Email verified successfully."
      });
    } catch (error: any) {
      return res
        .status(error.statusCode || 500)
        .json({
          success: false,
          message:
            error.message
        });
    }
  };



export const resendVerification =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const { email } = req.body;

      await resendVerificationEmail(
        email
      );

      return res.status(200).json({
        success: true,
        message:
          "Verification email sent successfully."
      });
    } catch (error: any) {
      return res
        .status(error.statusCode || 500)
        .json({
          success: false,
          message:
            error.message ||
            "Something went wrong."
        });
    }
  };