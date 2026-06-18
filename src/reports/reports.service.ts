import { Injectable } from '@nestjs/common';
import { MockDbService } from '../common/mock-db.service';
import { Application, Interview } from '../common/types';

@Injectable()
export class ReportsService {
  constructor(private readonly db: MockDbService) {}

  async hiringFunnel(): Promise<{ stage: string; total: number }[]> {
    const applications =
      await this.db.readArray<Application>('applications.json');
    const map = new Map<string, number>();

    applications.forEach((item) => {
      map.set(item.stage, (map.get(item.stage) ?? 0) + 1);
    });

    return Array.from(map.entries()).map(([stage, total]) => ({
      stage,
      total,
    }));
  }

  async interviewScores(): Promise<{
    averageScore: number;
    totalInterviews: number;
  }> {
    const interviews = await this.db.readArray<Interview>('interviews.json');
    const total = interviews.length;
    const scoreSum = interviews.reduce((acc, item) => acc + item.score, 0);

    return {
      averageScore: total === 0 ? 0 : Math.round(scoreSum / total),
      totalInterviews: total,
    };
  }
}
