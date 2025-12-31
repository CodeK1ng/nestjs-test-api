import { Injectable } from '@nestjs/common';
import { UserDTO } from './dto/createUser.dto';
import { promises } from 'dns';

interface User {
  id: number;
  name: string;
  email: string;
  phoneNumber: string;
}

@Injectable()
export class UsersService {
  private users: User[] = [];
  private nextId = 1;

  createUser(payload: UserDTO): User {
    var user: User = {
      id: this.nextId++,
      name: payload.name,
      email: payload.email,
      phoneNumber: payload.phoneNumber,
    };

    this.users.push(user);

    return user;
  }

  getUsers(): User[] {
    var users = this.users;

    return users;
  }

  getUser(id: number): User {
    var user = this.users.filter((user) => user.id == id)[0];
    return user;
  }
}
