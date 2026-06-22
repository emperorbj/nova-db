import {User} from '../users/user.model.ts';
import { sendEmail } from "../../utils/sendEmail.ts";
import { UserRole,type UserRoleType } from "../../types/user.ts";

import mongoose from "mongoose";


export const getAllUsers = async (page: number,limit: number) => {
  const skip = (page - 1) * limit;

  const [users, total] = await Promise.all([
    User.find()
      .select("-password -refreshToken")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    User.countDocuments()
  ]);

  return {
    users,

    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  };
};

export const getSingleUser = async (userId: string) => {
  if (!mongoose.Types.ObjectId.isValid(userId)) {
    throw {
      statusCode: 400,
      message: "Invalid user id."
    };
  }

  const user = await User.findById(
    userId
  ).select(
    "-password -refreshToken"
  );

  if (!user) {
    throw {
      statusCode: 404,
      message: "User not found."
    };
  }

  return user;
};

export const changeUserRole = async (userId: string,role: string,currentAdminId: string) => {
  if (!mongoose.Types.ObjectId.isValid(userId)) {
    throw {
      statusCode: 400,
      message: "Invalid user id."
    };
  }

  if (userId === currentAdminId) {
    throw {
      statusCode: 403,
      message:
        "You cannot change your own role."
    };
  }

  if (
    !Object.values(UserRole).includes(
      role as UserRoleType
    )
  ) {
    throw {
      statusCode: 400,
      message: "Invalid role."
    };
  }

  const user = await User.findById(
    userId
  ).select(
    "-password"
  )

  if (!user) {
    throw {
      statusCode: 404,
      message: "User not found."
    };
  }

  if (user.role === UserRole.ADMIN) {
    throw {
      statusCode: 403,
      message:
        "Admin role cannot be modified."
    };
  }

  user.role = role as UserRoleType;

  await user.save();
  await sendEmail({
      to: user.email,
      subject: `Nova LMS: Your role has been updated to ${role}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #333; max-width: 600px; border: 1px solid #e0e0e0; border-radius: 8px;">
          <h2 style="color: #4F46E5;">Hello ${user.fullName || 'there'},</h2>
          <p>This is to inform you that your account role on <strong>Nova LMS</strong> has been updated by an administrator.</p>
          
          <div style="background-color: #f3f4f6; padding: 15px; border-radius: 6px; margin: 20px 0; border-left: 4px solid #4F46E5;">
            <strong>New Access Level:</strong> 
            <span style="text-transform: uppercase; color: #4F46E5; font-weight: bold; font-size: 1.1em;">
              ${role}
            </span>
          </div>
          
          <p>Please log out and log back into your account to see these changes take effect.</p>
          <p>If you have any questions or believe this update was a mistake, please reach out to our support team.</p>
          <br />
          <p>Best regards,<br /><strong>The Nova LMS Team</strong></p>
        </div>
      `
    });

  return user;
};

export const removeUser = async (
  userId: string,
  currentAdminId: string
) => {
  if (
    !mongoose.Types.ObjectId.isValid(
      userId
    )
  ) {
    throw {
      statusCode: 400,
      message: "Invalid user id."
    };
  }

  if (userId === currentAdminId) {
    throw {
      statusCode: 403,
      message:
        "You cannot delete your own account."
    };
  }

  const user = await User.findById(
    userId
  );

  if (!user) {
    throw {
      statusCode: 404,
      message: "User not found."
    };
  }

  if (user.role === UserRole.ADMIN) {
    throw {
      statusCode: 403,
      message:
        "Admin accounts cannot be deleted."
    };
  }

  await User.findByIdAndDelete(
    userId
  );

  return true;
};