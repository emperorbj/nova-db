import dotenv from "dotenv";

dotenv.config();

import app from "./app.ts";

import { connectToDatabase } from "./configs/db.ts";

const start = async () => {

  await connectToDatabase();

  app.listen(process.env.PORT, () => {
    console.log(
      `Server running on ${process.env.PORT}`
    );
  });
};

start();