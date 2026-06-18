import { ActivityLoggerService } from '../common/activity-logger.service';
import { MockDbService } from '../common/mock-db.service';
import { Job } from '../common/types';
import { CreateJobDto, UpdateJobDto } from './jobs.dto';
export declare class JobsService {
    private readonly db;
    private readonly activityLogger;
    constructor(db: MockDbService, activityLogger: ActivityLoggerService);
    findAll(): Promise<Job[]>;
    findBySlug(slug: string): Promise<Job>;
    create(payload: CreateJobDto): Promise<Job>;
    update(id: string, payload: UpdateJobDto): Promise<Job>;
    remove(id: string): Promise<{
        success: true;
    }>;
    duplicate(id: string): Promise<Job>;
    toggleActive(id: string): Promise<Job>;
}
