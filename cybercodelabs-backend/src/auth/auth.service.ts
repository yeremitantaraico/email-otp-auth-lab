import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as jwt from 'jsonwebtoken';
import { LoginDto } from './dto/login.dto';
import { PublicUser } from './types/user.type';
import { UsersService } from './users.service';

type AuthTokenPayload = {
  sub: string;
  fullName: string;
  role: string;
};

@Injectable()
export class AuthService {
  constructor(
    private readonly config: ConfigService,
    private readonly usersService: UsersService,
  ) {}

  login({ username, password }: LoginDto) {
    const secret = this.config.get<string>('JWT_SECRET');

    if (!secret) {
      throw new UnauthorizedException('Auth is not configured');
    }

    const user = this.usersService.findByCredentials(username, password);

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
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
      role: user.role,
    };
  }
}
