import { Controller, Get } from '@nestjs/common';
import { ReportsService } from './reports.service';

@Controller('reports')
export class ReportsController {
  constructor(private readonly reportsService: ReportsService) {}

  @Get('hiring-funnel')
  async hiringFunnel() {
    return this.reportsService.hiringFunnel();
  }

  @Get('interview-scores')
  async interviewScores() {
    return this.reportsService.interviewScores();
  }
}
