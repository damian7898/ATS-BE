import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { MockDbService } from '../common/mock-db.service';
import { Candidate } from '../common/types';
import { CreateCandidateDto, UpdateCandidateDto } from './candidates.dto';

@Injectable()
export class CandidatesService {
  constructor(private readonly db: MockDbService) {}

  async findAll(filters?: {
    name?: string;
    skill?: string;
    location?: string;
    status?: string;
  }): Promise<Candidate[]> {
    const candidates = await this.db.readArray<Candidate>('candidates.json');
    return candidates.filter((candidate) => {
      const fullName =
        `${candidate.firstName} ${candidate.lastName}`.toLowerCase();
      const byName = filters?.name
        ? fullName.includes(filters.name.toLowerCase())
        : true;
      const bySkill = filters?.skill
        ? candidate.skills.some((skill) =>
            skill.toLowerCase().includes(filters.skill!.toLowerCase()),
          )
        : true;
      const byLocation = filters?.location
        ? candidate.location
            .toLowerCase()
            .includes(filters.location.toLowerCase())
        : true;
      const byStatus = filters?.status
        ? candidate.status === filters.status
        : true;
      return byName && bySkill && byLocation && byStatus;
    });
  }

  async findOne(id: string): Promise<Candidate> {
    const candidates = await this.db.readArray<Candidate>('candidates.json');
    const candidate = candidates.find((item) => item.id === id);
    if (!candidate) {
      throw new NotFoundException('Candidate not found');
    }
    return candidate;
  }

  async create(payload: CreateCandidateDto): Promise<Candidate> {
    const candidates = await this.db.readArray<Candidate>('candidates.json');
    const now = new Date().toISOString();
    const candidate: Candidate = {
      id: randomUUID(),
      status: payload.status ?? 'Applied',
      createdAt: now,
      updatedAt: now,
      ...payload,
    };

    candidates.unshift(candidate);
    await this.db.writeArray('candidates.json', candidates);
    return candidate;
  }

  async update(id: string, payload: UpdateCandidateDto): Promise<Candidate> {
    const candidates = await this.db.readArray<Candidate>('candidates.json');
    const index = candidates.findIndex((item) => item.id === id);
    if (index < 0) {
      throw new NotFoundException('Candidate not found');
    }

    candidates[index] = {
      ...candidates[index],
      ...payload,
      updatedAt: new Date().toISOString(),
    };

    await this.db.writeArray('candidates.json', candidates);
    return candidates[index];
  }
}
