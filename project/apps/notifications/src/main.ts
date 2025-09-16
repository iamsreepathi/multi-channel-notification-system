import { NestFactory } from '@nestjs/core';
import { NotificationsModule } from './notifications.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { Logger } from 'nestjs-pino';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    NotificationsModule,
    {
      transport: Transport.RMQ,
      bufferLogs: true,
      options: {
        urls: [process.env.RMQ_URL ?? 'amqp://guest:guest@localhost:5672'],
        queue: 'notifications_queue',
        queueOptions: {
          durable: true,
          exclusive: false,
          autoDelete: false,
          arguments: {
            'x-dead-letter-exchange': 'dlx.notifications',
            'x-dead-letter-routing-key': 'failed',
          },
        },
        exchange: 'notifications.events',
        exchangeType: 'topic',
        routingKey: 'order.*',
        prefetchCount: 10, // Process 10 messages at once
        noAck: false,
        persistent: true,
      },
    },
  );
  app.useLogger(app.get(Logger));
  await app.listen();
}
bootstrap();
