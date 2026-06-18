import { Controller, Get } from '@nestjs/common';
import { DashboardResponse } from '../common/types';
import { DashboardService } from './dashboard.service';

@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get()
  async summary(): Promise<DashboardResponse> {
    return this.dashboardService.getSummary();
  }
}
