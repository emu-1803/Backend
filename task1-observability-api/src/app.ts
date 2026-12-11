import express from "express";
import dotenv from "dotenv";

import observabilityMiddleware from "./middlewares/observability.middleware";
import requireApiKey from "./middlewares/requireApiKey.middleware";
import errorMiddleware from "./middlewares/error.middleware";
import userRoutes from "./routes/user.routes";

dotenv.config();

const app = express();

app.use(express.json());

app.use(observabilityMiddleware);

// Protect routes below this line
app.use(requireApiKey);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Task 1 API is running successfully!",
  });
});

app.use("/api/users", userRoutes);

app.use(errorMiddleware);

export default app;
