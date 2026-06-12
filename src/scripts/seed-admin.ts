import bcrypt from "bcrypt";
import dotenv from "dotenv";

import { connectToDatabase } from "../configs/db.ts";
import {
  User
} from "../modules/users/user.model.ts";
import { UserRole } from "../types/user.ts";

dotenv.config();

const seedAdmin = async () => {
  await connectToDatabase();

  const exists =
    await User.findOne({
      email:
        process.env.ADMIN_EMAIL
    });

  if (exists) {
    console.log(
      "Admin already exists"
    );

    process.exit();
  }

  const password =
    await bcrypt.hash(
      process.env.ADMIN_PASSWORD!,
      10
    );

  await User.create({
    fullName: "Platform Admin",
    email:process.env.ADMIN_EMAIL,
    password,
    role: UserRole.ADMIN,
    isVerified: true
  });

  console.log(
    "Admin created successfully"
  );

  process.exit();
};

seedAdmin();