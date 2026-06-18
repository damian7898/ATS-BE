import { ReportsService } from './reports.service';
export declare class ReportsController {
    private readonly reportsService;
    constructor(reportsService: ReportsService);
    hiringFunnel(): Promise<{
        stage: string;
        total: number;
    }[]>;
    interviewScores(): Promise<{
        averageScore: number;
        totalInterviews: number;
    }>;
}
