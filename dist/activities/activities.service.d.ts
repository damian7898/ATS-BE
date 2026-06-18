import { MockDbService } from '../common/mock-db.service';
import { Activity } from '../common/types';
export declare class ActivitiesService {
    private readonly db;
    constructor(db: MockDbService);
    findAll(): Promise<Activity[]>;
}
