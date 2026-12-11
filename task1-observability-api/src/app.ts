import express from "express";
import dotenv from "dotenv";

import observabilityMiddleware from "./middlewares/observability.middleware";
import errorMiddleware from "./middlewares/error.middleware";
import userRoutes from "./routes/user.routes";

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

app.use("/api/users", userRoutes);

// Register LAST
app.use(errorMiddleware);

export default app;
