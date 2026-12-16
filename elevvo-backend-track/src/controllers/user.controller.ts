import { Request, Response } from "express";
import userService from "../services/user.service";

class UserController {
  getAllUsers(req: Request, res: Response): void {
    const users = userService.getAllUsers();

    res.status(200).json({
      success: true,
      data: users,
    });
  }

  getUserById(req: Request, res: Response): void {
    const id = Number(req.params.id);

    const user = userService.getUserById(id);

    if (!user) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });

      return;
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  }

  createUser(req: Request, res: Response): void {
    const { name, email } = req.body;

    const newUser = userService.createUser(name, email);

    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: newUser,
    });
  }

  updateUser(req: Request, res: Response): void {
    const id = Number(req.params.id);

    const { name, email } = req.body;

    const updatedUser = userService.updateUser(id, name, email);

    if (!updatedUser) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });

      return;
    }

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updatedUser,
    });
  }

  deleteUser(req: Request, res: Response): void {
    const id = Number(req.params.id);

    const deleted = userService.deleteUser(id);

    if (!deleted) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });

      return;
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  }
}

export default new UserController();
