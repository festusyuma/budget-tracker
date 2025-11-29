import { NestFactory } from '@nestjs/core';

import { SeedModule } from './seed.module';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(SeedModule);
  await app.close();
}

bootstrap()
  .then(() => console.log('Seed complete'))
  .catch((e) => console.error('seed error: ', e));
