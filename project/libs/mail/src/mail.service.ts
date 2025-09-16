import { EmailNotificationData } from '@app/types/interfaces/mail.interface';
import { MailerService } from '@nestjs-modules/mailer';
import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class MailService {
  private logger = new Logger(MailService.name);

  constructor(private readonly mailerService: MailerService) {}

  async send(data: EmailNotificationData, context: Record<string, any>) {
    try {
      await this.mailerService.sendMail({
        to: data.to,
        subject: data.subject,
        template: data.template,
        context,
      });
      this.logger.log({
        msg: 'Email notification sent',
        to: data.to,
        body: `Email sent successfully to ${data.to}. Subject: ${data.subject}`,
        timestamp: new Date().toISOString(),
      });
      return {
        success: true,
        body: context,
        to: data.to,
      };
    } catch (error) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      const message = error?.message as string;
      this.logger.error({
        msg: 'Failed to send SMS notification',
        to: data.to,
        error: message,
        timestamp: new Date().toISOString(),
      });
      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      throw new Error(`Failed to send sms notification: ${message}`);
    }
  }
}
