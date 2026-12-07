import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ZodPipe } from './common/pipes/zod.pipe.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ZodPipe()
  );

  const swaggerConfig = new DocumentBuilder()
    .setTitle('I hate search work')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const swaggerFactory = () => SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api', app, swaggerFactory());

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
