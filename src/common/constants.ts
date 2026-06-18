import { ApplicationStage, UserRole } from './types';

export const STAGES: ApplicationStage[] = [
  'Applied',
  'Screening',
  'Interview',
  'Technical Interview',
  'Offer',
  'Hired',
  'Rejected',
];

export const ROLES: UserRole[] = [
  'Admin',
  'Recruiter',
  'Hiring Manager',
  'Interviewer',
  'Viewer',
];
