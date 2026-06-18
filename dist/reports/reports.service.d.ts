import { MockDbService } from '../common/mock-db.service';
export declare class ReportsService {
    private readonly db;
    constructor(db: MockDbService);
    hiringFunnel(): Promise<{
        stage: string;
        total: number;
    }[]>;
    interviewScores(): Promise<{
        averageScore: number;
        totalInterviews: number;
    }>;
}
