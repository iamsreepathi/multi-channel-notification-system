import { SmsNotificationData } from '@app/types/interfaces/mail.interface';
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Twilio } from 'twilio';

@Injectable()
export class SmsService {
  private logger = new Logger(SmsService.name);

  private twilioClient: Twilio;

  constructor(config: ConfigService) {
    const accountSid = config.get<string>('TWILIO_ACCOUNT_SID');
    const authToken = config.get<string>('TWILIO_AUTH_TOKEN');
    if (!accountSid || !authToken)
      throw new Error('Twilio configuration is missing');
    this.twilioClient = new Twilio(accountSid, authToken);
  }

  async send(data: SmsNotificationData) {
    try {
      const message = await this.twilioClient.messages.create({
        to: data.to,
        from: data.from,
        body: data.body,
      });
      this.logger.log({
        msg: 'SMS notification sent',
        to: data.to,
        from: data.from,
        body: data.body,
        timestamp: new Date().toISOString(),
      });
      return {
        success: true,
        messageSid: message.sid,
        body: data.body,
        to: message.to,
        from: message.from,
      };
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      const message = error?.message as string;
      this.logger.error({
        msg: 'Failed to send SMS notification',
        to: data.to,
        from: data.from,
        error: message,
        timestamp: new Date().toISOString(),
      });
      throw new Error(`Failed to send sms: ${message}`);
    }
  }
}
