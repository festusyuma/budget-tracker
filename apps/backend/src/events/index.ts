import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions } from '@nestjs/microservices';

import { EventModule } from './event.module';
import { AwsTransporter } from './event.transporter';
import { HttpFilter } from './filters/http-filter';

async function bootstrap() {
  const strategy = new AwsTransporter();

  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    EventModule,
    { strategy }
  );

  app.useGlobalFilters(new HttpFilter());

  await app.init();

  const taskName = process.env.TASK_NAME;
  if (!taskName) throw new Error('task name is required');

  const payload = JSON.parse(process.env.PAYLOAD ?? '{}');
  const handler = strategy.getHandlerByPattern(taskName);

  Logger.log({ taskName, payload, handlerFound: !!handler });

  return handler?.(payload);
}

void bootstrap();
