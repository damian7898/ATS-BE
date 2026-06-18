export type JobStatus = 'open' | 'closed' | 'draft';
export type JobModality = 'onsite' | 'remote' | 'hybrid';
export type EmploymentType = 'full-time' | 'part-time' | 'contract' | 'internship';
export type ApplicationStage = 'Applied' | 'Screening' | 'Interview' | 'Technical Interview' | 'Offer' | 'Hired' | 'Rejected';
export type UserRole = 'Admin' | 'Recruiter' | 'Hiring Manager' | 'Interviewer' | 'Viewer';
export interface Department {
    id: string;
    name: string;
    description?: string;
}
export interface Skill {
    id: string;
    name: string;
    category: string;
}
export interface User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: UserRole;
    active: boolean;
    avatarUrl?: string;
    createdAt: string;
    updatedAt: string;
}
export interface Job {
    id: string;
    slug: string;
    title: string;
    description: string;
    requirements: string[];
    salary: string;
    location: string;
    department: string;
    modality: JobModality;
    employmentType: EmploymentType;
    status: JobStatus;
    isActive: boolean;
    createdBy: string;
    createdAt: string;
    updatedAt: string;
}
export interface Candidate {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    linkedin?: string;
    github?: string;
    cvUrl?: string;
    location: string;
    status: ApplicationStage;
    skills: string[];
    summary?: string;
    createdAt: string;
    updatedAt: string;
}
export interface Application {
    id: string;
    candidateId: string;
    jobId: string;
    stage: ApplicationStage;
    source: string;
    appliedAt: string;
    updatedAt: string;
}
export interface Interview {
    id: string;
    candidateId: string;
    jobId: string;
    interviewerId: string;
    date: string;
    notes: string;
    score: number;
    createdAt: string;
    updatedAt: string;
}
export interface Activity {
    id: string;
    type: 'job_created' | 'job_updated' | 'job_deleted' | 'application_created' | 'application_stage_changed' | 'candidate_hired' | 'interview_created' | 'settings_updated';
    actorId: string;
    targetType: 'job' | 'candidate' | 'application' | 'interview' | 'settings';
    targetId: string;
    message: string;
    metadata?: Record<string, string | number | boolean | null>;
    createdAt: string;
}
export interface Settings {
    language: 'es' | 'en';
    theme: 'light' | 'dark';
    updatedAt: string;
}
export interface DashboardKpis {
    openJobs: number;
    closedJobs: number;
    totalCandidates: number;
    totalInterviews: number;
    hires: number;
    rejections: number;
    avgHiringTimeDays: number;
}
export interface DashboardResponse {
    kpis: DashboardKpis;
    applicationsByStage: {
        stage: ApplicationStage;
        value: number;
    }[];
    hiresPerMonth: {
        month: string;
        value: number;
    }[];
}
