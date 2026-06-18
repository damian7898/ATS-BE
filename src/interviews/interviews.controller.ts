import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { Interview } from '../common/types';
import type { CreateInterviewDto, UpdateInterviewDto } from './interviews.dto';
import { InterviewsService } from './interviews.service';

@Controller('interviews')
export class InterviewsController {
  constructor(private readonly interviewsService: InterviewsService) {}

  @Get()
  async findAll(): Promise<Interview[]> {
    return this.interviewsService.findAll();
  }

  @Post()
  async create(@Body() payload: CreateInterviewDto): Promise<Interview> {
    return this.interviewsService.create(payload);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() payload: UpdateInterviewDto,
  ): Promise<Interview> {
    return this.interviewsService.update(id, payload);
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<{ success: true }> {
    return this.interviewsService.remove(id);
  }
}
