import { ActivityLoggerService } from '../common/activity-logger.service';
import { MockDbService } from '../common/mock-db.service';
import { Settings } from '../common/types';
import { UpdateSettingsDto } from './settings.dto';
export declare class SettingsService {
    private readonly db;
    private readonly activityLogger;
    constructor(db: MockDbService, activityLogger: ActivityLoggerService);
    getSettings(): Promise<Settings>;
    update(payload: UpdateSettingsDto): Promise<Settings>;
}
