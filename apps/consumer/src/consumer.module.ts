import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConsumerService } from './consumer.service';
import { defaultUsersProtoPath } from './users-proto.path';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ClientsModule.registerAsync([
      {
        name: 'USER_PACKAGE',
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (configService: ConfigService) => ({
          transport: Transport.GRPC,
          options: {
            package: 'users',
            protoPath:
              configService.get<string>('USERS_PROTO_PATH') ??
              defaultUsersProtoPath(),
            url: configService.get<string>(
              'PRODUCER_GRPC_URL',
              'localhost:50051',
            ),
          },
        }),
      },
    ]),
  ],
  providers: [ConsumerService],
})
export class ConsumerModule {}
