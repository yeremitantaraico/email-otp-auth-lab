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

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  login(@Body() body: LoginDto) {
    if (!body.username?.trim() || !body.password) {
      throw new UnauthorizedException('Username and password are required');
    }

    return this.authService.login({
      username: body.username.trim(),
      password: body.password,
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
