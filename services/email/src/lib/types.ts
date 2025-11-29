export type EmailModuleConfig = {
  templates: Record<string, EmailTemplate>;
};

export type SesConfiguration = {
  region: string;
};

export type EmailBody = {
  to: string[];
  template: string;
  subject?: string;
  data?: Record<string, string>;
};

export interface EmailTemplate {
  from: string;
  subject: string;
  raw?: boolean;
  body: (data?: Record<string, string>) => string;
}
