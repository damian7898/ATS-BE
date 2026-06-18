import { Body, Controller, Get, Param, Post, Put, Query } from '@nestjs/common';
import { Candidate } from '../common/types';
import { CandidatesService } from './candidates.service';
import type { CreateCandidateDto, UpdateCandidateDto } from './candidates.dto';

@Controller('candidates')
export class CandidatesController {
  constructor(private readonly candidatesService: CandidatesService) {}

  @Get()
  async findAll(
    @Query('name') name?: string,
    @Query('skill') skill?: string,
    @Query('location') location?: string,
    @Query('status') status?: string,
  ): Promise<Candidate[]> {
    return this.candidatesService.findAll({ name, skill, location, status });
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Candidate> {
    return this.candidatesService.findOne(id);
  }

  @Post()
  async create(@Body() payload: CreateCandidateDto): Promise<Candidate> {
    return this.candidatesService.create(payload);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() payload: UpdateCandidateDto,
  ): Promise<Candidate> {
    return this.candidatesService.update(id, payload);
  }
}
