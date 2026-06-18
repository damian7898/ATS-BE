import { MockDbService } from '../common/mock-db.service';
import { User } from '../common/types';
export declare class UsersService {
    private readonly db;
    constructor(db: MockDbService);
    findAll(): Promise<User[]>;
}
