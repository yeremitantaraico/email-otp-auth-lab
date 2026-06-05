import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { Resend } from 'resend';

const ALLOWED_EMAIL_BODIES = [
  'email-verification-preview_01',
  'email-verification-preview_02',
] as const;

type EmailBodyName = (typeof ALLOWED_EMAIL_BODIES)[number];

type EmailBodyVariables = {
  appName: string;
  code: string;
  expiresMinutes: string;
  fullName: string;
};

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly resend: Resend | null;

  constructor(private readonly config: ConfigService) {
    const apiKey = this.config.get<string>('RESEND_API_KEY');
    this.resend = apiKey ? new Resend(apiKey) : null;
  }

  async sendOtpEmail(to: string, fullName: string, otp: string): Promise<void> {
    if (!this.resend) {
      throw new InternalServerErrorException('Email service is not configured');
    }

    const from = this.config.get<string>(
      'RESEND_FROM',
      'GitHub Testy <onboarding@resend.dev>',
    );
    const appName = this.config.get<string>(
      'API_DESCRIPTION',
      'Email OTP Authentication Lab',
    );
    const expiresMinutes = String(
      this.config.get<number>('OTP_EXPIRES_MINUTES', 10),
    );

    const html = this.renderEmailBody({
      appName,
      code: otp,
      expiresMinutes,
      fullName,
    });

    const { error } = await this.resend.emails.send({
      from,
      to: [to],
      subject: `${appName} - Código de verificación`,
      html,
    });

    if (error) {
      this.logger.error(`Resend error: ${error.message}`);
      throw new InternalServerErrorException('Could not send verification email');
    }
  }

  private renderEmailBody(variables: EmailBodyVariables): string {
    const templateName = this.resolveEmailBodyName();
    const filePath = resolve(
      process.cwd(),
      this.config.get<string>('EMAIL_BODY_DIR', './email-body'),
      `${templateName}.html`,
    );

    let html: string;

    try {
      html = readFileSync(filePath, 'utf-8');
    } catch {
      throw new InternalServerErrorException(
        `Email body template not found: ${filePath}`,
      );
    }

    return html
      .replaceAll('{{appName}}', variables.appName)
      .replaceAll('{{code}}', variables.code)
      .replaceAll('{{expiresMinutes}}', variables.expiresMinutes)
      .replaceAll('{{fullName}}', variables.fullName);
  }

  private resolveEmailBodyName(): EmailBodyName {
    const configured = this.config.get<string>(
      'EMAIL_BODY',
      'email-verification-preview_02',
    );

    if (!ALLOWED_EMAIL_BODIES.includes(configured as EmailBodyName)) {
      throw new InternalServerErrorException(
        `Invalid EMAIL_BODY. Allowed: ${ALLOWED_EMAIL_BODIES.join(', ')}`,
      );
    }

    return configured as EmailBodyName;
  }
}
