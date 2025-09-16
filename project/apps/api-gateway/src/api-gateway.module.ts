/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Module } from '@nestjs/common';
import { ApiGatewayController } from './api-gateway.controller';
import { ApiGatewayService } from './api-gateway.service';
import { NotificationsModule } from './notifications/notifications.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { LoggerModule } from 'nestjs-pino';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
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
                },
        };
      },
    }),
    NotificationsModule,
  ],
  controllers: [ApiGatewayController],
  providers: [ApiGatewayService],
})
export class ApiGatewayModule {}
