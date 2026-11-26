import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import Anthropic from '@anthropic-ai/sdk';
import { env } from '../../config/env.js';

@Injectable()
export class ClaudeClientProvider {
  private instance?: Anthropic;

  get client(): Anthropic {
    if (!env.ANTHROPIC_API_KEY) {
      throw new ServiceUnavailableException(
        'ANTHROPIC_API_KEY is not configured',
      );
    }
    this.instance ??= new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
    return this.instance;
  }
}
