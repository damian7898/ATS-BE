import { AiService } from './ai.service';
export declare class AiController {
    private readonly aiService;
    constructor(aiService: AiService);
    parseCv(): {
        name: string;
        email: string;
        skills: string[];
    };
    match(payload?: Record<string, unknown>): {
        score: number;
        matchingSkills: string[];
    };
    semanticSearch(q?: string): {
        id: string;
        name: string;
        reason: string;
    }[];
}
