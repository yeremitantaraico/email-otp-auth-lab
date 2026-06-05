import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomInt } from 'crypto';

type OtpEntry = {
  code: string;
  username: string;
  expiresAt: number;
};

@Injectable()
export class OtpService {
  private readonly store = new Map<string, OtpEntry>();

  constructor(private readonly config: ConfigService) {}

  create(email: string, username: string): string {
    const length = this.config.get<number>('OTP_LENGTH', 6);
    const max = 10 ** length;
    const code = randomInt(0, max).toString().padStart(length, '0');
    const ttlMinutes = this.config.get<number>('OTP_EXPIRES_MINUTES', 10);

    this.store.set(email, {
      code,
      username,
      expiresAt: Date.now() + ttlMinutes * 60 * 1000,
    });

    return code;
  }

  validate(email: string, otp: string): string | null {
    const entry = this.store.get(email);

    if (!entry) {
      return null;
    }

    if (Date.now() > entry.expiresAt) {
      this.store.delete(email);
      return null;
    }

    if (entry.code !== otp.trim()) {
      return null;
    }

    this.store.delete(email);
    return entry.username;
  }
}
