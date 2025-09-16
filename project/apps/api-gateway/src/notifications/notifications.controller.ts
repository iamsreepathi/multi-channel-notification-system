import { Body, Controller, Post } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import type { OrderCreatedEvent } from '@app/types';

@Controller('notifications')
export class NotificationsController {
  constructor(private readonly service: NotificationsService) {}

  @Post('')
  create(@Body() event: OrderCreatedEvent) {
    return this.service.createdOrder(event);
  }
}
