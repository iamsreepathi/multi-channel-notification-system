/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Module } from '@nestjs/common';
import { NotificationsController } from './notifications.controller';
import { NotificationsService } from './notifications.service';
import { EmailNotificationStrategy } from './strategies/email.strategy';
import { SmsNotificationStrategy } from './strategies/sms.strategy';
import { PushNotificationStrategy } from './strategies/push.strategy';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MailModule } from '@app/mail';
import { SmsModule } from '@app/sms';
import { LoggerModule } from 'nestjs-pino';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    LoggerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        return {
          pinoHttp:
            process.env.NODE_ENV === 'development'
              ? {
                  level: config.get<string>('LOG_LEVEL'),
                  transport: {
                    target: 'pino-pretty',
                    options: {
                      colorize: true,
                      singleLine: true,
                    },
                  },
                  redact: ['password', '*.password'],
                  serializers: {
                    req: (data) => {
                      const { id, method, url } = data;
                      return {
                        id,
                        method,
                        url,
                      };
                    },
                    res: (data) => {
                      const { statusCode, responseTime } = data;
                      return { statusCode, responseTime };
                    },
                    err: (data) => {
                      const { message, type } = data;
                      return {
                        message,
                        type,
                      };
                    },
                  },
                }
              : {
                  autoLogging: false,
                },
        };
      },
    }),
    MailModule,
    SmsModule,
  ],
  controllers: [NotificationsController],
  providers: [
    NotificationsService,
    EmailNotificationStrategy,
    SmsNotificationStrategy,
    PushNotificationStrategy,
  ],
})
export class NotificationsModule {}
