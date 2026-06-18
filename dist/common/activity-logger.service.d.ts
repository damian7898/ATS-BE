import { MockDbService } from './mock-db.service';
import { Activity } from './types';
export declare class ActivityLoggerService {
    private readonly db;
    constructor(db: MockDbService);
    log(entry: Omit<Activity, 'id' | 'createdAt'>): Promise<void>;
}
