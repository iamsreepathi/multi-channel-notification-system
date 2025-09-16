import { User } from '@app/types';
import { NotificationStrategy } from './notification.strategy';
import { Injectable } from '@nestjs/common';
import { MailService } from '@app/mail';
import {
  EmailNotificationData,
  NotificationResponse,
} from '@app/types/interfaces/mail.interface';

@Injectable()
export class EmailNotificationStrategy implements NotificationStrategy {
  constructor(private readonly mailService: MailService) {}

  async send(user: User, event: any): Promise<NotificationResponse> {
    const data: EmailNotificationData = {
      to: user.email,
      subject: `Order Created`,
      template: './order-created',
    };

    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return await this.mailService.send(data, event);
  }

  getChannelType(): string {
    return 'email';
  }
}
