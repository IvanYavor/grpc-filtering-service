import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { readFileSync } from 'fs';
import { join } from 'path';
import { User } from './interfaces/user.interface';

@Controller()
export class ProducerController {
  @GrpcMethod('UserService', 'GetFilteredUsers')
  getFilteredUsers(): { users: User[] } {
    const filePath = join(process.cwd(), 'apps/producer/src/data/users.json');

    const file = readFileSync(filePath, 'utf-8');
    const users: User[] = JSON.parse(file) as User[];

    const filteredUsers = users.filter((user) => user.age > 18);

    return {
      users: filteredUsers,
    };
  }
}
