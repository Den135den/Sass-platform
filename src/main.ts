import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { writeFileSync } from 'fs';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const port = configService.get<string>('PORT_SERVER');

  if (!port) throw new Error('PORT_SERVER is not defined');

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Example API')
    .setDescription('API documentation')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  writeFileSync('swagger.json', JSON.stringify(document, null, 2));
  SwaggerModule.setup('api', app, document);

  // Consumer
  try {
    app.connectMicroservice({
      transport: Transport.RMQ,
      options: {
        urls: [configService.get<string>('RABBITMQ_URL')],
        queue: configService.get<string>('RABBITMQ_QUEUE'),
        queueOptions: { durable: true },
      },
    });

    // Мікросервіс
    await app.startAllMicroservices();
    await app.listen(port);
  } catch (err) {
    console.error('Error starting server', err);
    process.exit(1);
  }
}
bootstrap();
