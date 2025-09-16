import { User } from '@app/types';
import { NotificationStrategy } from './notification.strategy';
import { Injectable } from '@nestjs/common';
import { NotificationResponse } from '@app/types/interfaces/mail.interface';

@Injectable()
export class PushNotificationStrategy implements NotificationStrategy {
  async send(user: User, event: any): Promise<NotificationResponse> {
    if (user.deviceId) {
      await this.mockPushServiceSend();
      return {
        to: user.deviceId,
        success: true,
        body: event as Record<string, unknown>,
      };
    }
    throw new Error('User does not have a device id assigned.');
  }

  private mockPushServiceSend() {
    return new Promise<string>((resolve) => {
      setTimeout(() => resolve('Push notification sent'), 1000);
    });
  }

  getChannelType(): string {
    return 'push';
  }
}
