import { Body, Controller, Get, Query } from '@nestjs/common';
import { AiService } from './ai.service';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Get('parse-cv')
  parseCv(): { name: string; email: string; skills: string[] } {
    return this.aiService.parseCv();
  }

  @Get('match')
  match(@Body() payload?: Record<string, unknown>): {
    score: number;
    matchingSkills: string[];
  } {
    const job = (payload?.job ?? {}) as Record<string, unknown>;
    const candidate = (payload?.candidate ?? {}) as Record<string, unknown>;

    return this.aiService.match(job, candidate);
  }

  @Get('semantic-search')
  semanticSearch(@Query('q') q = 'Candidatos con experiencia en APIs') {
    return this.aiService.semanticSearch(q);
  }
}
