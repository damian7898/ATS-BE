import { MockDbService } from '../common/mock-db.service';
import { User, UserRole } from '../common/types';
export declare class AuthService {
    private readonly db;
    constructor(db: MockDbService);
    login(email: string, role?: UserRole): Promise<{
        token: string;
        user: User;
    }>;
}
