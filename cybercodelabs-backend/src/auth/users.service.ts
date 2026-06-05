import {
  Injectable,
  InternalServerErrorException,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { PublicUser, StoredUser } from './types/user.type';

@Injectable()
export class UsersService implements OnModuleInit {
  private users: StoredUser[] = [];

  constructor(private readonly config: ConfigService) {}

  onModuleInit() {
    this.loadUsers();
  }

  private loadUsers() {
    const filePath = this.getUsersFilePath();

    try {
      const raw = readFileSync(filePath, 'utf-8');
      const parsed = JSON.parse(raw) as StoredUser[];

      if (!Array.isArray(parsed) || parsed.length === 0) {
        throw new Error('Users file must contain at least one user');
      }

      this.users = parsed.map((user) => this.normalizeUser(user));
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Unknown users file error';
      throw new InternalServerErrorException(
        `Could not load users from ${filePath}: ${message}`,
      );
    }
  }

  private getUsersFilePath() {
    const configuredPath = this.config.get<string>(
      'USERS_FILE',
      './data/users.json',
    );
    return resolve(process.cwd(), configuredPath);
  }

  private normalizeUser(user: StoredUser): StoredUser {
    const fullName = user.fullName?.trim();
    const username = user.username?.trim();
    const password = user.password;
    const role = user.role?.trim();

    if (!fullName || !username || !password || !role) {
      throw new Error('Each user must include fullName, username, password and role');
    }

    return { fullName, username, password, role };
  }

  findByCredentials(username: string, password: string): PublicUser | null {
    const user = this.users.find(
      (entry) => entry.username === username && entry.password === password,
    );

    if (!user) {
      return null;
    }

    return this.toPublicUser(user);
  }

  findByUsername(username: string): PublicUser | null {
    const user = this.users.find((entry) => entry.username === username);
    return user ? this.toPublicUser(user) : null;
  }

  private toPublicUser(user: StoredUser): PublicUser {
    return {
      fullName: user.fullName,
      username: user.username,
      role: user.role,
    };
  }
}
