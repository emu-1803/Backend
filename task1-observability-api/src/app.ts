import express from "express";
import dotenv from "dotenv";
import observabilityMiddleware from "./middlewares/observability.middleware";

dotenv.config();

const app = express();

app.use(express.json());

app.use(observabilityMiddleware);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Task 1 API is running successfully!",
  });
});

export default app;
