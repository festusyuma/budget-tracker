/**
 * This is not a production server yet!
 * This is only a minimal backend to get started.
 */

import { ErrorSchemaKeys } from '@fy-tools/rpc-server';
import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import type { SchemaObject } from '@nestjs/swagger/dist/interfaces/open-api-spec.interface';
import { type } from 'arktype';
import { createProxyMiddleware } from 'http-proxy-middleware';

import { AppModule } from './app.module';
import { BaseInterceptor } from './interceptors/base.interceptor';

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter()
  );

  const basePath = process.env.BASE_PATH ?? '';
  const port = process.env.PORT || 3000;

  const globalPrefix = '/api';
  app.setGlobalPrefix(globalPrefix);

  if (basePath && basePath !== globalPrefix) {
    const proxy = createProxyMiddleware({
      pathFilter: `${basePath}/**`,
      target: `http://localhost:${port}`,
      changeOrigin: false,
      pathRewrite: { [`^${basePath}`]: globalPrefix },
      headers: {
        Connection: 'keep-alive',
      },
    });

    app.use(proxy);
  }

  app.useGlobalInterceptors(new BaseInterceptor());

  const config = new DocumentBuilder()
    .setTitle('Redeemed Airtime API')
    .setDescription('Redeemed Airtime api docs')
    .setVersion('1.0')
    .addBearerAuth();

  const document = SwaggerModule.createDocument(app, config.build());

  document.components = {
    ...(document.components ?? {}),
    schemas: {
      ...(document.components?.schemas ?? {}),
      [ErrorSchemaKeys.ALL]: type({
        success: ['boolean', '=', false],
        errors: 'string[]',
      }).toJsonSchema() as SchemaObject,
    },
  };

  SwaggerModule.setup('docs', app, document, { useGlobalPrefix: true });

  await app.listen(port, '0.0.0.0');

  Logger.log(`🚀 Application is running on: http://localhost:${port}`);
}

bootstrap();
