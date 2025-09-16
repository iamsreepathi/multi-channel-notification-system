import { User } from '@app/types';
import { NotificationResponse } from '@app/types/interfaces/mail.interface';

export interface NotificationStrategy {
  send(user: User, event: any): Promise<NotificationResponse>;
  getChannelType(): string;
}
