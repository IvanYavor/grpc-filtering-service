import { Injectable } from '@nestjs/common';
import { readFileSync } from 'fs';
import { join } from 'path';
import { User } from './interfaces/user.interface';

@Injectable()
export class ProducerService {
  private readonly usersJsonPath = join(
    process.cwd(),
    'apps/producer/src/data/users.json',
  );

  getFilteredUsers(): { users: User[] } {
    const file = readFileSync(this.usersJsonPath, 'utf-8');
    const users: User[] = JSON.parse(file) as User[];
    const filteredUsers = users.filter((user) => user.age > 18);

    return { users: filteredUsers };
  }
}
