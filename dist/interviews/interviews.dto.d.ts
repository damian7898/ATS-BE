export interface CreateInterviewDto {
    candidateId: string;
    jobId: string;
    interviewerId: string;
    date: string;
    notes: string;
    score: number;
}
export type UpdateInterviewDto = Partial<CreateInterviewDto>;
