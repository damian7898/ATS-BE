import { ActivityLoggerService } from '../common/activity-logger.service';
import { MockDbService } from '../common/mock-db.service';
import { Application } from '../common/types';
import { CreateApplicationDto, UpdateApplicationStageDto } from './applications.dto';
export declare class ApplicationsService {
    private readonly db;
    private readonly activityLogger;
    constructor(db: MockDbService, activityLogger: ActivityLoggerService);
    findAll(): Promise<Application[]>;
    create(payload: CreateApplicationDto): Promise<Application>;
    updateStage(id: string, payload: UpdateApplicationStageDto): Promise<Application>;
}
