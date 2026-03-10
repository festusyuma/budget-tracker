import {
  SendEmailCommand,
  SendEmailCommandInput,
  SESClient,
} from '@aws-sdk/client-ses';
import { HttpException, Injectable } from '@nestjs/common';

import type { EmailBody } from '../types';
import { EmailConfig } from '../util/email.config';

@Injectable()
export class EmailService extends SESClient {
  constructor(private emailConfig: EmailConfig) {
    super();
  }

  async sendEmail(params: EmailBody) {
    const Charset = 'UTF-8';

    const template = this.emailConfig.templates[params.template];
    if (!template) {
      throw new HttpException({ message: 'invalid template' }, 500);
    }

    const mailBody: SendEmailCommandInput = {
      Source: params.from ?? template.from,
      Destination: { ToAddresses: params.to },
      Message: {
        Subject: {
          Charset,
          Data: params.subject ?? template.subject,
        },
        Body: {
          Html: {
            Charset,
            Data: template.body(params.data),
          },
        },
      },
    };

    const command = new SendEmailCommand(mailBody);
    const res = await this.send(command);
    console.log('Send mail response: ', res);
  }
}
