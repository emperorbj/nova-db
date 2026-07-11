import bcrypt from 'bcrypt';
import {User} from '../users/user.model.ts';
import { generateAccessToken,generateRefreshToken } from '../../utils/jwt.ts';
import crypto from "crypto";
import jwt from "jsonwebtoken";
import { sendEmail } from "../../utils/sendEmail.ts";

export const registerUser = async (fullName: string, email: string, password: string) => {

    const existingUser = await User.findOne({email})

    if(existingUser){
        throw {
            status: 409,
            message: 'User with this email already exists'
        }
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const verificationToken = crypto.randomBytes(32).toString("hex");

    const hashedVerificationToken =
    crypto
      .createHash("sha256")
      .update(verificationToken)
      .digest("hex");

    const user = await User.create({
        fullName,
        email,
        password: hashedPassword,
        verificationToken: hashedVerificationToken,
        verificationTokenExpiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000)
    })


    const verificationUrl = `${process.env.CLIENT_URL}/verify-email?token=${verificationToken}`;

    try {
      await sendEmail({
      to: user.email,

      subject: "Verify Your Email",

      html: `
        <div style="font-family: Arial, sans-serif;">
          <h2>Welcome to Nova LMS 🎉</h2>

          <p>
            Thank you for creating an account.
          </p>

          <p>
            Please verify your email by clicking the button below:
          </p>

          <a
            href="${verificationUrl}"
            style="
              display:inline-block;
              padding:12px 20px;
              background:#2563eb;
              color:#fff;
              text-decoration:none;
              border-radius:6px;
            "
          >
            Verify Email
          </a>

          <p style="margin-top:20px;">
            This verification link expires in
            24 hours.
          </p>

          <p>
            If you did not create this account,
            please ignore this email.
          </p>
        </div>
      `
    })
  } catch(emailError:any) {
  console.error("Failed to send verification email:", emailError.code, emailError.message);
  }

    return {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        verificationToken: verificationToken,
        verificationTokenExpiresAt: user.verificationTokenExpiresAt,
        isVerified: user.isVerified
    }
}

export const loginUser = async (email: string, password: string) => {

    const user = await User.findOne({email})
    if(!user){
        throw {
            status: 401,
            message: 'Invalid email it does not exist'
        }
    }

      if (!user.isVerified) {
    throw {
      statusCode: 403,
      message:
        "Please verify your email before logging in."
    };
  }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if(!isPasswordValid){
        throw {
            status: 401,
            message: 'Invalid password'
        }
    }

    const accessToken = generateAccessToken(user._id.toString(), user.role);
    const refreshToken = generateRefreshToken(user._id.toString());
    user.refreshToken = refreshToken;
    await user.save();

    return {
        accessToken,
        refreshToken,
        user: {
            id: user._id,
            fullName: user.fullName,
            email: user.email,
            role: user.role
        }

    }
}

export const logoutUser = async (
  userId: string
) => {
  const user =
    await User.findById(userId);

  if (!user) {
    throw {
      statusCode: 404,
      message: "User not found."
    };
  }

  user.refreshToken = null;

  await user.save();

  return true;
};

export const forgotPassword = async (
  email: string
) => {
  const user =
    await User.findOne({ email });

  if (!user) {
    throw {
      statusCode: 404,
      message:
        "No account found with this email."
    };
  }

  const token =
    crypto.randomBytes(32).toString("hex");

  user.resetPasswordToken = token;

  user.resetPasswordExpiresAt =
    new Date(
      Date.now() + 15 * 60 * 1000
    );

  await user.save();

  const resetUrl =
    `${process.env.CLIENT_URL}/reset-password?token=${token}`;

  await sendEmail({
    to: user.email,
    subject: "Reset Your Password",

    html: `
      <h2>Password Reset Request</h2>
      <p>
        Click the button below to reset your password.
      </p>
      <a href="${resetUrl}">
        Reset Password
      </a>
      <p>
        This link expires in 15 minutes.
      </p>
    `
  });

  return true;
};


export const resetPassword = async (
  token: string,
  password: string
) => {
  const user =
    await User.findOne({
      resetPasswordToken: token,

      resetPasswordExpiresAt: {
        $gt: new Date()
      }
    });

  if (!user) {
    throw {
      statusCode: 400,
      message:
        "Invalid or expired token."
    };
  }

  user.password =
    await bcrypt.hash(password, 10);

  user.resetPasswordToken = null;

  user.resetPasswordExpiresAt =
    null;

  await user.save();

  return true;
};


export const refreshAccessToken =
  async (
    refreshToken: string
  ) => {
    const decoded = jwt.verify(
      refreshToken,
      process.env
        .JWT_REFRESH_SECRET!
    ) as {
      userId: string;
    };

    const user =
      await User.findById(
        decoded.userId
      );

    if (
      !user ||
      user.refreshToken !==
        refreshToken
    ) {
      throw {
        statusCode: 401,
        message:
          "Invalid refresh token."
      };
    }

    const accessToken =
      generateAccessToken(
        user._id.toString(),
        user.role
      );

    return accessToken;
  };


export const verifyEmail = async (
  token: string
) => {
  const hashedToken = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");

  const user =
    await User.findOne({
      verificationToken:
        hashedToken,

      verificationTokenExpiresAt: {
        $gt: new Date()
      }
    });

  if (!user) {
    throw {
      statusCode: 400,
      message:
        "Verification link is invalid or expired."
    };
  }

  user.isVerified = true;

  user.verificationToken = null;

  user.verificationTokenExpiresAt =
    null;

  await user.save();

  return true;
};




export const resendVerificationEmail =
  async (email: string) => {
    const user = await User.findOne({
      email
    });

    if (!user) {
      throw {
        statusCode: 404,
        message: "User not found."
      };
    }

    if (user.isVerified) {
      throw {
        statusCode: 400,
        message:
          "Email is already verified."
      };
    }

    const verificationToken =
      crypto
        .randomBytes(32)
        .toString("hex");

    const hashedVerificationToken =
      crypto
        .createHash("sha256")
        .update(verificationToken)
        .digest("hex");

    user.verificationToken =
      hashedVerificationToken;

    user.verificationTokenExpiresAt =
      new Date(
        Date.now() +
          24 * 60 * 60 * 1000
      );

    await user.save();

    const verificationUrl =
      `${process.env.CLIENT_URL}/verify-email?token=${verificationToken}`;

    await sendEmail({
      to: user.email,

      subject: "Verify Your Email",

      html: `
        <div style="font-family: Arial, sans-serif;">
          <h2>Email Verification</h2>

          <p>
            Click the button below to verify your email.
          </p>

          <a
            href="${verificationUrl}"
            style="
              display:inline-block;
              padding:12px 20px;
              background:#2563eb;
              color:white;
              text-decoration:none;
              border-radius:6px;
            "
          >
            Verify Email
          </a>

          <p>
            This link expires in 24 hours.
          </p>
        </div>
      `
    });

    return true;
  };