import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export type ApiStatus = {
  status: 'ok';
  name: string;
  description: string | null;
  version: string;
  environment: string;
};

@Injectable()
export class AppService {
  constructor(private readonly config: ConfigService) {}

  getStatus(): ApiStatus {
    return {
      status: 'ok',
      name: this.config.get<string>('API_NAME', 'api'),
      description: this.config.get<string>('API_DESCRIPTION') ?? null,
      version: this.config.get<string>('API_VERSION', '1.0.0'),
      environment: this.config.get<string>('NODE_ENV', 'development'),
    };
  }
}
