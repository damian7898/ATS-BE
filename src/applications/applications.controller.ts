import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { Application } from '../common/types';
import type {
  CreateApplicationDto,
  UpdateApplicationStageDto,
} from './applications.dto';
import { ApplicationsService } from './applications.service';

@Controller('applications')
export class ApplicationsController {
  constructor(private readonly applicationsService: ApplicationsService) {}

  @Get()
  async findAll(): Promise<Application[]> {
    return this.applicationsService.findAll();
  }

  @Post()
  async create(@Body() payload: CreateApplicationDto): Promise<Application> {
    return this.applicationsService.create(payload);
  }

  @Patch(':id/stage')
  async updateStage(
    @Param('id') id: string,
    @Body() payload: UpdateApplicationStageDto,
  ): Promise<Application> {
    return this.applicationsService.updateStage(id, payload);
  }
}
