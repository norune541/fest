import { Logger, StandardSchemaValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { ClaudeMessageAdapter } from './modules/claude/claudeMessageAdapter.js';

import { AppModule } from './app.module.js';
import { env } from './config/env.js';

async function bootstrap() {
  const logger = new Logger('Bootstrap');
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.set('trust proxy', 1);
  app.enableCors({
    origin: env.FRONTEND_URL,
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE'],
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization'],
    exposedHeaders: ['Retry-After'],
  });
  app.use(helmet());
  app.setGlobalPrefix('api');
  app.useGlobalPipes(new StandardSchemaValidationPipe());

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Fest API')
    .setDescription('Fest hackathon starter API')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, document, { jsonDocumentUrl: 'api-json' });

  await app.listen(env.PORT, '0.0.0.0');
  logger.log(`API running at http://localhost:${env.PORT}/api`);
  logger.log(`Swagger UI: http://localhost:${env.PORT}/docs`);
  try {
    const claude = app.get(ClaudeMessageAdapter);

    const response = await claude.sendMessage(
      'Reply with exactly one word: SUCCESS. Do not include anything else.',
    );

    console.log(response.trim());
  } catch (error) {
    logger.error('Claude startup test failed', error);
  }
}

void bootstrap();
