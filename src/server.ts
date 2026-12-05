
import { app } from "./app.js";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const DB_URL = process.env.MONGODB_URI;
const PORT = Number(process.env.PORT) || 3000;

if (!DB_URL) {
  throw new Error("MONGODB_URI is not defined");
}

const startServer = async () => {
  try {
    await mongoose.connect(DB_URL);
    console.log("MongoDB Connected");

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup error:", error);
    process.exit(1);
  }
};

startServer();
