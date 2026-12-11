import { Request, Response, NextFunction } from "express";

const requireApiKey = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const apiKey = req.header("x-api-key");

  if (!apiKey) {
    res.status(401).json({
      success: false,
      message: "API key is missing.",
    });

    return;
  }

  if (apiKey !== process.env.API_KEY) {
    res.status(401).json({
      success: false,
      message: "Invalid API key.",
    });

    return;
  }

  next();
};

export default requireApiKey;
