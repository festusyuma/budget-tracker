import { NestFactory } from '@nestjs/core';

import { CategorySeed } from './category.seed';
import { SeedModule } from './seed.module';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(SeedModule);

  const categorySeed = app.get(CategorySeed);
  await categorySeed.saveCategories();

  await app.close();
}

bootstrap()
  .then(() => console.log('Seed complete'))
  .catch((e) => console.error('seed error: ', e));
