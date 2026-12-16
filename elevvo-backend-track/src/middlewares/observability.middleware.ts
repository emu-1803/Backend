import { Request, Response, NextFunction } from "express";

const observabilityMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const startTime = Date.now();

  res.on("finish", () => {
    const endTime = Date.now();
    const executionTime = endTime - startTime;

    console.log(
      `[${new Date().toISOString()}] ${req.method} ${req.originalUrl} - ${executionTime} ms`,
    );
  });

  next();
};

export default observabilityMiddleware;
