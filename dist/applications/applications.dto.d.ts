import { ApplicationStage } from '../common/types';
export interface CreateApplicationDto {
    candidateId: string;
    jobId: string;
    stage?: ApplicationStage;
    source?: string;
}
export interface UpdateApplicationStageDto {
    stage: ApplicationStage;
}
