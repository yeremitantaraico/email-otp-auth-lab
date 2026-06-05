import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as jwt from 'jsonwebtoken';
import { LoginDto } from './dto/login.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { MailService } from './mail.service';
import { OtpService } from './otp.service';
import { PublicUser } from './types/user.type';
import { UsersService } from './users.service';

type AuthTokenPayload = {
  sub: string;
  fullName: string;
  email: string;
  role: string;
};

@Injectable()
export class AuthService {
  constructor(
    private readonly config: ConfigService,
    private readonly usersService: UsersService,
    private readonly otpService: OtpService,
    private readonly mailService: MailService,
  ) {}

  async requestOtp({ email, password }: LoginDto) {
    const user = this.usersService.findByEmailAndPassword(email, password);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const otp = this.otpService.create(user.email, user.username);
    await this.mailService.sendOtpEmail(user.email, user.fullName, otp);

    return {
      message: 'Verification code sent to your email',
      email: user.email,
    };
  }

  verifyOtpAndLogin({ email, otp }: VerifyOtpDto) {
    const secret = this.config.get<string>('JWT_SECRET');

    if (!secret) {
      throw new UnauthorizedException('Auth is not configured');
    }

    const username = this.otpService.validate(email, otp);

    if (!username) {
      throw new UnauthorizedException('Invalid or expired verification code');
    }

    const user = this.usersService.findByUsername(username);

    if (!user) {
      throw new UnauthorizedException('User no longer exists');
    }

    const expiresIn = this.config.get<string>('JWT_EXPIRES_IN', '24h');
    const token = jwt.sign(this.toTokenPayload(user), secret, {
      expiresIn: expiresIn as jwt.SignOptions['expiresIn'],
    });

    return {
      accessToken: token,
      user,
    };
  }

  verifyToken(token: string): PublicUser {
    const secret = this.config.get<string>('JWT_SECRET');

    if (!secret) {
      throw new UnauthorizedException('Auth is not configured');
    }

    try {
      const payload = jwt.verify(token, secret) as jwt.JwtPayload & AuthTokenPayload;
      const username = payload.sub as string;

      const user = this.usersService.findByUsername(username);

      if (!user) {
        throw new UnauthorizedException('User no longer exists');
      }

      return user;
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }

      throw new UnauthorizedException('Invalid or expired token');
    }
  }

  private toTokenPayload(user: PublicUser): AuthTokenPayload {
    return {
      sub: user.username,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    };
  }
}
