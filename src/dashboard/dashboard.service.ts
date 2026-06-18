import { Injectable } from '@nestjs/common';
import { MockDbService } from '../common/mock-db.service';
import {
  DashboardResponse,
  Job,
  Application,
  Candidate,
  Interview,
} from '../common/types';
import { STAGES } from '../common/constants';

@Injectable()
export class DashboardService {
  constructor(private readonly db: MockDbService) {}

  async getSummary(): Promise<DashboardResponse> {
    const [jobs, applications, candidates, interviews] = await Promise.all([
      this.db.readArray<Job>('jobs.json'),
      this.db.readArray<Application>('applications.json'),
      this.db.readArray<Candidate>('candidates.json'),
      this.db.readArray<Interview>('interviews.json'),
    ]);

    const hires = applications.filter((item) => item.stage === 'Hired').length;
    const rejections = applications.filter(
      (item) => item.stage === 'Rejected',
    ).length;

    const avgHiringTimeDays = this.computeAverageHiringTime(applications);

    return {
      kpis: {
        openJobs: jobs.filter((item) => item.status === 'open').length,
        closedJobs: jobs.filter((item) => item.status === 'closed').length,
        totalCandidates: candidates.length,
        totalInterviews: interviews.length,
        hires,
        rejections,
        avgHiringTimeDays,
      },
      applicationsByStage: STAGES.map((stage) => ({
        stage,
        value: applications.filter((item) => item.stage === stage).length,
      })),
      hiresPerMonth: this.getHiresPerMonth(applications),
    };
  }

  private computeAverageHiringTime(applications: Application[]): number {
    const hired = applications.filter((item) => item.stage === 'Hired');
    if (hired.length === 0) {
      return 0;
    }

    const totalDays = hired.reduce((acc, item) => {
      const start = new Date(item.appliedAt).getTime();
      const end = new Date(item.updatedAt).getTime();
      return acc + Math.max(1, Math.round((end - start) / 86400000));
    }, 0);

    return Math.round(totalDays / hired.length);
  }

  private getHiresPerMonth(
    applications: Application[],
  ): { month: string; value: number }[] {
    const monthMap = new Map<string, number>();

    applications
      .filter((item) => item.stage === 'Hired')
      .forEach((item) => {
        const month = new Date(item.updatedAt).toISOString().slice(0, 7);
        monthMap.set(month, (monthMap.get(month) ?? 0) + 1);
      });

    if (monthMap.size === 0) {
      return [
        { month: '2026-01', value: 1 },
        { month: '2026-02', value: 2 },
        { month: '2026-03', value: 3 },
      ];
    }

    return Array.from(monthMap.entries()).map(([month, value]) => ({
      month,
      value,
    }));
  }
}
