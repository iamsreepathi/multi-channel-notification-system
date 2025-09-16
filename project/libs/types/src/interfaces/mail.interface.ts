export interface EmailNotificationData {
  to: string;
  subject: string;
  template: string;
  from?: string;
}

export interface SmsNotificationData {
  to: string;
  body: string;
  from?: string;
}

export interface NotificationResponse {
  success: boolean;
  body: any;
  messageSid?: string;
  from?: string;
  to: string;
}
