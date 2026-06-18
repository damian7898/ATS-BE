import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
} from '@nestjs/common';
import { Roles } from '../common/rbac';
import { Job } from '../common/types';
import type { CreateJobDto, UpdateJobDto } from './jobs.dto';
import { JobsService } from './jobs.service';

@Controller('jobs')
export class JobsController {
  constructor(private readonly jobsService: JobsService) {}

  @Get()
  async findAll(): Promise<Job[]> {
    return this.jobsService.findAll();
  }

  @Get('slug/:slug')
  async findBySlug(@Param('slug') slug: string): Promise<Job> {
    return this.jobsService.findBySlug(slug);
  }

  @Post()
  @Roles('Admin', 'Recruiter', 'Hiring Manager')
  async create(@Body() payload: CreateJobDto): Promise<Job> {
    return this.jobsService.create(payload);
  }

  @Put(':id')
  @Roles('Admin', 'Recruiter', 'Hiring Manager')
  async update(
    @Param('id') id: string,
    @Body() payload: UpdateJobDto,
  ): Promise<Job> {
    return this.jobsService.update(id, payload);
  }

  @Delete(':id')
  @Roles('Admin', 'Recruiter')
  async remove(@Param('id') id: string): Promise<{ success: true }> {
    return this.jobsService.remove(id);
  }

  @Post(':id/duplicate')
  @Roles('Admin', 'Recruiter', 'Hiring Manager')
  async duplicate(@Param('id') id: string): Promise<Job> {
    return this.jobsService.duplicate(id);
  }

  @Patch(':id/toggle-active')
  @Roles('Admin', 'Recruiter', 'Hiring Manager')
  async toggleActive(@Param('id') id: string): Promise<Job> {
    return this.jobsService.toggleActive(id);
  }
}
