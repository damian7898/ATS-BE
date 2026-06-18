import { Candidate } from '../common/types';
import { CandidatesService } from './candidates.service';
import type { CreateCandidateDto, UpdateCandidateDto } from './candidates.dto';
export declare class CandidatesController {
    private readonly candidatesService;
    constructor(candidatesService: CandidatesService);
    findAll(name?: string, skill?: string, location?: string, status?: string): Promise<Candidate[]>;
    findOne(id: string): Promise<Candidate>;
    create(payload: CreateCandidateDto): Promise<Candidate>;
    update(id: string, payload: UpdateCandidateDto): Promise<Candidate>;
}
