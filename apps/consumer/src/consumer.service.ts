import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';

interface User {
  id: number;
  name: string;
  age: number;
}

interface FilteredUsersResponse {
  users: User[];
}

interface UserServiceClient {
  getFilteredUsers(data: object): Observable<FilteredUsersResponse>;
}

@Injectable()
export class ConsumerService implements OnModuleInit {
  private userService: UserServiceClient;

  constructor(@Inject('USER_PACKAGE') private readonly client: ClientGrpc) {}

  onModuleInit() {
    this.userService = this.client.getService<UserServiceClient>('UserService');

    this.userService.getFilteredUsers({}).subscribe({
      next: (response) => {
        console.log('Filtered Users:', response.users);
      },
      error: (error) => {
        console.error('Error calling Producer:', error);
      },
    });
  }
}
