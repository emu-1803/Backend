import { User } from "../models/user.model";

class UserService {
  private users: User[] = [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
    },
  ];

  getAllUsers(): User[] {
    return this.users;
  }

  getUserById(id: number): User | undefined {
    return this.users.find((user) => user.id === id);
  }

  createUser(name: string, email: string): User {
    const newUser: User = {
      id: this.users.length + 1,
      name,
      email,
    };

    this.users.push(newUser);

    return newUser;
  }

  updateUser(id: number, name: string, email: string): User | null {
    const user = this.users.find((user) => user.id === id);

    if (!user) {
      return null;
    }

    user.name = name;
    user.email = email;

    return user;
  }

  deleteUser(id: number): boolean {
    const index = this.users.findIndex((user) => user.id === id);

    if (index === -1) {
      return false;
    }

    this.users.splice(index, 1);

    return true;
  }
}

export default new UserService();
