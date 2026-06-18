import { ApplicationStage } from '../common/types';
export interface CreateCandidateDto {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    linkedin?: string;
    github?: string;
    cvUrl?: string;
    location: string;
    skills: string[];
    summary?: string;
    status?: ApplicationStage;
}
export type UpdateCandidateDto = Partial<CreateCandidateDto>;
