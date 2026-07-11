import dotenv from "dotenv";
dotenv.config();
import http from "http";
import app from "./app.ts";

import { connectToDatabase } from "./configs/db.ts";
import { initSocket } from "./configs/socket.ts";

const start = async () => {

  await connectToDatabase();
    const server = http.createServer(app);
  initSocket(server);
  console.log("Web socket connect")

  server.listen(process.env.PORT, () => {
    console.log(
      `Server running on ${process.env.PORT}`
    );
  });
};

start();