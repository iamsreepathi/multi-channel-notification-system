import { OrderCreatedEvent } from '@app/types';
import { Inject, Injectable, Logger } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(@Inject('NOTIFICATION_SERVICE') private client: ClientProxy) {}

  createdOrder(event: OrderCreatedEvent) {
    this.logger.log({
      msg: `Dispatching 'order.created' event`,
      orderId: event.orderId,
      userId: event.userId,
      timestamp: new Date().toISOString(),
      source: 'api-gateway',
    });
    this.client.emit('order.created', event);
    return event;
  }
}
