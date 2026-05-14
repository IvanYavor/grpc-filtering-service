import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';
import { User } from './interfaces/user.interface';
import { ProducerService } from './producer.service';

@Controller()
export class ProducerController {
  constructor(private readonly producerService: ProducerService) {}

  @GrpcMethod('UserService', 'GetFilteredUsers')
  getFilteredUsers(): { users: User[] } {
    return this.producerService.getFilteredUsers();
  }
}
