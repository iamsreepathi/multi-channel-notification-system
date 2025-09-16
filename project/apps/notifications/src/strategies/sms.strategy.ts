import { User } from '@app/types';
import { NotificationStrategy } from './notification.strategy';
import { Injectable } from '@nestjs/common';
import {
  NotificationResponse,
  SmsNotificationData,
} from '@app/types/interfaces/mail.interface';
import { SmsService } from '@app/sms';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class SmsNotificationStrategy implements NotificationStrategy {
  constructor(
    private readonly smsService: SmsService,
    private readonly config: ConfigService,
  ) {}

  async send(user: User, event: any): Promise<NotificationResponse> {
    if (user.phone) {
      const data: SmsNotificationData = {
        to: user.phone,
        from: this.config.get<string>('SMS_FROM', '+15005550006'),
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        body: `Your order ${event.orderId} is successfuly placed. We will send a confirmation message shortly.`,
      };
      return await this.smsService.send(data);
    }
    throw new Error('User does not have a phone number.');
  }

  getChannelType(): string {
    return 'sms';
  }
}
