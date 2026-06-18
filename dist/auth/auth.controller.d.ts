import { UserRole } from '../common/types';
import { AuthService } from './auth.service';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(payload: {
        email: string;
        role?: UserRole;
    }): Promise<{
        token: string;
        user: unknown;
    }>;
}
