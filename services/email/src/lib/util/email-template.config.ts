import type { EmailBody, EmailClient, EmailTemplate } from '../types';

export abstract class EmailTemplateConfig {
  protected constructor(
    private client: EmailClient,
    private template: EmailTemplate
  ) {}

  send(data: EmailBody) {
    return this.client.sendEmail({
      from: this.template.from,
      subject: this.template.subject,
      body: this.template.body(data.data ?? {}),
      to: [data.to],
    });
  }
}
