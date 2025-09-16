/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Controller, Logger } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { Ctx, EventPattern, Payload, RmqContext } from '@nestjs/microservices';
import type { OrderCreatedEvent } from '@app/types';

@Controller()
export class NotificationsController {
  private logger = new Logger(NotificationsController.name);

  constructor(private readonly service: NotificationsService) {}

  @EventPattern('order.created')
  async orderCreated(
    @Payload() event: OrderCreatedEvent,
    @Ctx() context: RmqContext,
  ) {
    const failed = await this.service.orderCreated(event);
    const channel = context.getChannelRef();
    const message = context.getMessage();
    if (failed !== undefined && failed) {
      this.logger.warn(
        'All notification channels failed to deliver the message.',
      );
      channel.nack(message, false, false);
    } else {
      channel.ack(message);
    }
  }
}
