import { MockDbService } from '../common/mock-db.service';
import { Candidate } from '../common/types';
import { CreateCandidateDto, UpdateCandidateDto } from './candidates.dto';
export declare class CandidatesService {
    private readonly db;
    constructor(db: MockDbService);
    findAll(filters?: {
        name?: string;
        skill?: string;
        location?: string;
        status?: string;
    }): Promise<Candidate[]>;
    findOne(id: string): Promise<Candidate>;
    create(payload: CreateCandidateDto): Promise<Candidate>;
    update(id: string, payload: UpdateCandidateDto): Promise<Candidate>;
}
