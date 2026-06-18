import { Controller, Get } from '@nestjs/common';
import { Activity } from '../common/types';
import { ActivitiesService } from './activities.service';

@Controller('activities')
export class ActivitiesController {
  constructor(private readonly activitiesService: ActivitiesService) {}

  @Get()
  async findAll(): Promise<Activity[]> {
    return this.activitiesService.findAll();
  }
}
