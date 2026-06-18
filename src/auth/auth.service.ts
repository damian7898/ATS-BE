import { Injectable, UnauthorizedException } from '@nestjs/common';
import { MockDbService } from '../common/mock-db.service';
import { User, UserRole } from '../common/types';

@Injectable()
export class AuthService {
  constructor(private readonly db: MockDbService) {}

  async login(
    email: string,
    role?: UserRole,
  ): Promise<{ token: string; user: User }> {
    const users = await this.db.readArray<User>('users.json');
    const user = users.find((item) => item.email === email) ?? users[0];

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const effectiveUser = role ? { ...user, role } : user;

    return {
      token: `mock-token-${effectiveUser.id}`,
      user: effectiveUser,
    };
  }
}
