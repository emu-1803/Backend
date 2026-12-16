import { User } from "../models/user.model";

class UserService {
  private users: User[] = [
    {
      id: 1,
      name: "John Doe",
      email: "john@example.com",
      password: "password123",
      role: "ADMIN",
    },
    {
      id: 2,
      name: "Jane Smith",
      email: "jane@example.com",
      password: "password123",
      role: "USER",
    },
  ];

  public getAllUsers(): User[] {
    return this.users;
  }

  public getUserById(id: number): User | undefined {
    return this.users.find((user) => user.id === id);
  }

  public getUserByEmail(email: string): User | undefined {
    return this.users.find(
      (user) => user.email.toLowerCase() === email.toLowerCase(),
    );
  }

  public createUser(user: User): User {
    this.users.push(user);
    return user;
  }

  public updateUser(id: number, updatedData: Partial<User>): User | null {
    const user = this.getUserById(id);

    if (!user) {
      return null;
    }

    Object.assign(user, updatedData);

    return user;
  }

  public deleteUser(id: number): boolean {
    const index = this.users.findIndex((user) => user.id === id);

    if (index === -1) {
      return false;
    }

    this.users.splice(index, 1);

    return true;
  }

  public getNextId(): number {
    return this.users.length > 0
      ? Math.max(...this.users.map((user) => user.id)) + 1
      : 1;
  }
}

export default new UserService();
