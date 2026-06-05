import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        AppService,
        {
          provide: ConfigService,
          useValue: {
            get: jest.fn((key: string, defaultValue?: string) => {
              const values: Record<string, string> = {
                API_NAME: 'api-mailer',
                API_DESCRIPTION: 'Mailer API',
                API_VERSION: '1.0.0',
                NODE_ENV: 'test',
              };

              return values[key] ?? defaultValue;
            }),
          },
        },
      ],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return API status', () => {
      expect(appController.getStatus()).toEqual({
        status: 'ok',
        name: 'api-mailer',
        description: 'Mailer API',
        version: '1.0.0',
        environment: 'test',
      });
    });
  });
});
