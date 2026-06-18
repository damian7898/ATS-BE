import { ActivityLoggerService } from '../common/activity-logger.service';
import { MockDbService } from '../common/mock-db.service';
import { Interview } from '../common/types';
import { CreateInterviewDto, UpdateInterviewDto } from './interviews.dto';
export declare class InterviewsService {
    private readonly db;
    private readonly activityLogger;
    constructor(db: MockDbService, activityLogger: ActivityLoggerService);
    findAll(): Promise<Interview[]>;
    create(payload: CreateInterviewDto): Promise<Interview>;
    update(id: string, payload: UpdateInterviewDto): Promise<Interview>;
    remove(id: string): Promise<{
        success: true;
    }>;
}
