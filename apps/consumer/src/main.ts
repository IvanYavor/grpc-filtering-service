import { NestFactory } from '@nestjs/core';
import { ConsumerModule } from './consumer.module';

async function bootstrap() {
  const app = await NestFactory.create(ConsumerModule);
  await app.listen(3001);

  console.log('Consumer app running on port 3001');
}

bootstrap().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
