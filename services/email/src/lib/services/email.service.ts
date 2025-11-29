import {
  SendEmailCommand,
  SendEmailCommandInput,
  SESClient,
} from '@aws-sdk/client-ses';
import { HttpException, Inject, Injectable } from '@nestjs/common';

import { MODULE_OPTIONS_TOKEN } from '../email.definition';
import type { EmailBody, EmailModuleConfig } from '../types';

@Injectable()
export class EmailService extends SESClient {
  constructor(
    @Inject(MODULE_OPTIONS_TOKEN) private emailConfig: EmailModuleConfig
  ) {
    super();
  }

  async sendEmail(params: EmailBody) {
    const Charset = 'UTF-8';

    const template = this.emailConfig.templates[params.template];
    if (!template) {
      throw new HttpException({ message: 'invalid template' }, 500);
    }

    const mailBody: SendEmailCommandInput = {
      Source: template.from,
      Destination: { ToAddresses: params.to },
      Message: {
        Subject: {
          Charset,
          Data: params.subject,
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
