import { Request, Response, NextFunction } from "express";
import authService from "../services/auth.service";

class AuthController {
  public async register(
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> {
    try {
      const { name, email, password } = req.body;

      const user = await authService.register(name, email, password);

      res.status(201).json({
        success: true,
        message: "User registered successfully.",
        data: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new AuthController();
