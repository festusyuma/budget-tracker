export type EmailModuleConfig = {
  templates: Record<string, EmailTemplate>;
};

export type SesConfiguration = {
  region: string;
};

export type EmailBody = {
  template: string;
  to: string[];
  from?: string;
  subject?: string;
  data?: Record<string, string>;
};

export interface EmailTemplate {
  from: string;
  subject: string;
  raw?: boolean;
  body: (data?: Record<string, string>) => string;
}
