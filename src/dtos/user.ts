import { User } from "../models/user";

export class UserDTO {
  constructor(private user: User) {}

  get id() {
    return this.user.id;
  }

  get email() {
    return this.user.email;
  }

  get name() {
    return this.user.name;
  }

  toJSON() {
    return {
      id: this.id,
      email: this.email,
      name: this.name,
    };
  }
}
