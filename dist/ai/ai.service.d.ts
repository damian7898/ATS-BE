import { Candidate, Job } from '../common/types';
export declare class AiService {
    parseCv(): {
        name: string;
        email: string;
        skills: string[];
    };
    match(job?: Partial<Job>, candidate?: Partial<Candidate>): {
        score: number;
        matchingSkills: string[];
    };
    semanticSearch(query: string): Array<{
        id: string;
        name: string;
        reason: string;
    }>;
}
