import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { UserDTO } from './dto/createUser.dto';

interface User {
  id: number;
  name: string;
  email: string;
  phoneNumber: string;
}

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  async addUser(@Body() payload: UserDTO): Promise<User> {
    return await this.usersService.createUser(payload);
  }

  @Get()
  async getUsers(): Promise<User[]> {
    return await this.usersService.getUsers();
  }

  @Get(':id')
  async getUser(@Param('id') id: number): Promise<User> {
    return await this.usersService.getUser(id);
  }
}
