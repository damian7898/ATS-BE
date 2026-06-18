import { Injectable } from '@nestjs/common';
import { Candidate, Job } from '../common/types';

@Injectable()
export class AiService {
  parseCv(): { name: string; email: string; skills: string[] } {
    return {
      name: 'John Doe',
      email: 'john@doe.com',
      skills: ['Python', 'FastAPI', 'Docker'],
    };
  }

  match(
    job?: Partial<Job>,
    candidate?: Partial<Candidate>,
  ): {
    score: number;
    matchingSkills: string[];
  } {
    const jobSkills = (job?.requirements ?? []).map((item) =>
      item.toLowerCase(),
    );
    const candidateSkills = (candidate?.skills ?? []).map((item) =>
      item.toLowerCase(),
    );

    const matchingSkills = candidateSkills
      .filter((skill) => jobSkills.some((required) => required.includes(skill)))
      .slice(0, 5);

    const score = Math.min(99, Math.max(45, matchingSkills.length * 18 + 56));

    return {
      score,
      matchingSkills:
        matchingSkills.length > 0 ? matchingSkills : ['Python', 'FastAPI'],
    };
  }

  semanticSearch(
    query: string,
  ): Array<{ id: string; name: string; reason: string }> {
    return [
      { id: 'cand-1', name: 'Candidate 1', reason: `Match for ${query}` },
      {
        id: 'cand-8',
        name: 'Candidate 8',
        reason: 'Strong API and backend experience',
      },
      {
        id: 'cand-17',
        name: 'Candidate 17',
        reason: 'Relevant technical interview score',
      },
    ];
  }
}
