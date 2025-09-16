import { OrderCreatedEvent, User } from '@app/types';
import { Injectable, Logger } from '@nestjs/common';
import { EmailNotificationStrategy } from './strategies/email.strategy';
import { SmsNotificationStrategy } from './strategies/sms.strategy';
import { PushNotificationStrategy } from './strategies/push.strategy';
import { NotificationStrategy } from './strategies/notification.strategy';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  user: User = {
    id: 'user123',
    name: 'John Doe',
    email: 'johndoe@example.com',
    phone: '+5571981265131',
    deviceId: 'device123',
    preferences: {
      channels: ['email', 'sms'],
      enabled: true,
    },
  };

  protected strategies = new Map<string, NotificationStrategy>();

  constructor(
    emailStrategy: EmailNotificationStrategy,
    smsStrategy: SmsNotificationStrategy,
    pusgStrategy: PushNotificationStrategy,
  ) {
    this.strategies.set(emailStrategy.getChannelType(), emailStrategy);
    this.strategies.set(smsStrategy.getChannelType(), smsStrategy);
    this.strategies.set(pusgStrategy.getChannelType(), pusgStrategy);
  }

  async orderCreated(event: OrderCreatedEvent) {
    this.logger.log({
      msg: `Received 'order.created' event`,
      orderId: event.orderId,
      userId: event.userId,
      timestamp: new Date().toISOString(),
      source: 'notification-service',
    });
    const preferences = this.user.preferences;

    if (preferences?.enabled) {
      const notifications = preferences.channels.map((channel) => {
        const strategy = this.strategies.get(channel);
        if (strategy) {
          return strategy.send(this.user, event);
        } else {
          this.logger.warn(`No strategy found for channel: ${channel}`);
        }
      });
      const result = await Promise.allSettled(notifications);
      const rejected = result.filter((r) => r.status === 'rejected');
      return rejected.length === notifications.length;
    }
  }
}
