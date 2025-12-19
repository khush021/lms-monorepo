import { ConfigService } from '@nestjs/config';

export const databaseConfig = (config: ConfigService) => ({
  url: config.get<string>('DATABASE_URL'),
});
