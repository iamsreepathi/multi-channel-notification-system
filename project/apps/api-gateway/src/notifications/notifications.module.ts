import { Module } from '@nestjs/common';
import { NotificationsController } from './notifications.controller';
import { NotificationsService } from './notifications.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';

@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        inject: [ConfigService],
        name: 'NOTIFICATION_SERVICE',
        useFactory: (config: ConfigService) => ({
          transport: Transport.RMQ,
          options: {
            urls: [
              config.get<string>(
                'RMQ_URL',
                'amqp://guest:guest@localhost:5672',
              ),
            ],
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
          },
        }),
      },
    ]),
  ],
  controllers: [NotificationsController],
  providers: [NotificationsService],
})
export class NotificationsModule {}
