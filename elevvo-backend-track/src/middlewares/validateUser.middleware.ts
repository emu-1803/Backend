import { Request, Response, NextFunction } from "express";

const validateUser = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  const { name, email } = req.body;

  if (!name || typeof name !== "string" || name.trim() === "") {
    res.status(400).json({
      success: false,
      message: "Name is required.",
    });

    return;
  }

  if (!email || typeof email !== "string" || email.trim() === "") {
    res.status(400).json({
      success: false,
      message: "Email is required.",
    });

    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    res.status(400).json({
      success: false,
      message: "Invalid email format.",
    });

    return;
  }

  next();
};

export default validateUser;
