import bcrypt from "bcrypt";
import { User } from "../models/user.model";
import userService from "./user.service";

class AuthService {
  public async register(
    name: string,
    email: string,
    password: string,
  ): Promise<User> {
    const existingUser = userService.getUserByEmail(email);

    if (existingUser) {
      throw new Error("Email already exists.");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser: User = {
      id: userService.getNextId(),
      name,
      email,
      password: hashedPassword,
      role: "USER",
    };

    userService.createUser(newUser);

    return newUser;
  }
}

export default new AuthService();
