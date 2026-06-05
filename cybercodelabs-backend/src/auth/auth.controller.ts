import {
  Body,
  Controller,
  Get,
  Headers,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  requestOtp(@Body() body: LoginDto) {
    if (!body.email?.trim() || !body.password) {
      throw new UnauthorizedException('Email and password are required');
    }

    return this.authService.requestOtp({
      email: body.email.trim().toLowerCase(),
      password: body.password,
    });
  }

  @Post('verify-otp')
  verifyOtp(@Body() body: VerifyOtpDto) {
    if (!body.email?.trim() || !body.otp?.trim()) {
      throw new UnauthorizedException('Email and verification code are required');
    }

    return this.authService.verifyOtpAndLogin({
      email: body.email.trim().toLowerCase(),
      otp: body.otp.trim(),
    });
  }

  @Get('verify')
  verify(@Headers('authorization') authorization?: string) {
    const token = authorization?.replace(/^Bearer\s+/i, '');

    if (!token) {
      throw new UnauthorizedException('Missing token');
    }

    return this.authService.verifyToken(token);
  }
}
