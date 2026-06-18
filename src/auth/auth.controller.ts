import { Body, Controller, Post } from '@nestjs/common';
import { UserRole } from '../common/types';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(
    @Body() payload: { email: string; role?: UserRole },
  ): Promise<{ token: string; user: unknown }> {
    return this.authService.login(payload.email, payload.role);
  }
}
