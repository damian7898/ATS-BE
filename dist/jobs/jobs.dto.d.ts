import { EmploymentType, JobModality, JobStatus } from '../common/types';
export interface CreateJobDto {
    title: string;
    description: string;
    requirements: string[];
    salary: string;
    location: string;
    department: string;
    modality: JobModality;
    employmentType: EmploymentType;
    status: JobStatus;
}
export interface UpdateJobDto extends Partial<CreateJobDto> {
    isActive?: boolean;
}
