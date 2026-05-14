import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';
import { ProducerModule } from './producer.module';
import { defaultUsersProtoPath } from './users-proto.path';

async function bootstrap() {
  const app = await NestFactory.create(ProducerModule);
  const configService = app.get(ConfigService);

  const protoPath =
    configService.get<string>('USERS_PROTO_PATH') ?? defaultUsersProtoPath();

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.GRPC,
    options: {
      package: 'users',
      protoPath,
      url: configService.get<string>('PRODUCER_GRPC_BIND', '0.0.0.0:50051'),
    },
  });

  await app.startAllMicroservices();

  const bind =
    configService.get<string>('PRODUCER_GRPC_BIND') ?? '0.0.0.0:50051';
  console.log(`Producer gRPC service listening (${bind}), proto ${protoPath}`);
}

bootstrap().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
