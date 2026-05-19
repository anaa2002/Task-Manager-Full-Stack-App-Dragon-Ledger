import app from "./src/app.js";
import dotenv from "dotenv";
dotenv.config();
import { connectDB } from "./src/config/db.js";

const PORT = process.env.PORT || 5001;

async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`server running on port: ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start the server:", error);
    process.exit(1);
  }
}

startServer();
