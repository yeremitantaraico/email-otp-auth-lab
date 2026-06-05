import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { MailService } from './mail.service';
import { OtpService } from './otp.service';
import { UsersService } from './users.service';

@Module({
  controllers: [AuthController],
  providers: [AuthService, UsersService, OtpService, MailService],
  exports: [AuthService],
})
export class AuthModule {}
