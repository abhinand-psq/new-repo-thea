import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import db from "./db/connection.js";
import records from "./routes/record.js";

const PORT = process.env.PORT;
const app = express();

app.use(cors());
app.use(express.json());
app.get("/health", async (_req, res) => {
  try {
    await db.command({ ping: 1 });
    res.status(200).json({ status: "ok" });
  } catch (error) {
    console.error("Health check failed:", error);
    res.status(503).json({ status: "error", message: "Database unavailable" });
  }
});
app.use("/record", records);

// start the Express server
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
