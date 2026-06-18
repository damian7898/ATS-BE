import { MockDbService } from '../common/mock-db.service';
import { DashboardResponse } from '../common/types';
export declare class DashboardService {
    private readonly db;
    constructor(db: MockDbService);
    getSummary(): Promise<DashboardResponse>;
    private computeAverageHiringTime;
    private getHiresPerMonth;
}
