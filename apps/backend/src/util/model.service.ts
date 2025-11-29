import { GoogleGenAI } from '@google/genai';
import { Injectable, Logger } from '@nestjs/common';

import { EnvService } from './env.service';

@Injectable()
export class ModelService {
  private ai: GoogleGenAI;

  constructor(private env: EnvService) {
    this.ai = new GoogleGenAI({
      apiKey: this.env.get('GEMINI_KEY'),
    });
  }

  async generateJson<T>(content: string, sample: T) {
    const res = await this.ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `
        ${content}\n
        **Expected JSON Output Format (example - provide a complete valid JSON object):**

        \`\`\`json
        ${JSON.stringify(sample, null, 2)}
        \`\`\`
      `,
    });

    Logger.log(JSON.stringify({ res }, null, 2));

    const text = res.text;
    if (!text) throw new Error('unable to generate');

    const jsonString = res.text.replace(/```json\n|\n```/g, '').trim();
    return JSON.parse(jsonString) as T;
  }
}
