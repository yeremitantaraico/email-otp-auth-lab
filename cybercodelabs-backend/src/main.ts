import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { RequestMethod } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);

  const port = config.get<number>('PORT', 3000);
  const apiPrefix = config.get<string>('API_NAME', 'api');

  app.setGlobalPrefix(apiPrefix, {
    exclude: [{ path: '', method: RequestMethod.GET }],
  });
  app.enableCors();

  await app.listen(port);
  console.log(
    `Application running on http://localhost:${port}/${apiPrefix} (${config.get('API_DESCRIPTION') ?? 'API'} v${config.get('API_VERSION') ?? '1.0.0'})`,
  );
}
bootstrap();
