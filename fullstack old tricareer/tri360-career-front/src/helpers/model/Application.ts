import { AiResult } from './AiResult';
import { HistoriqueApplication } from './HistoriqueApplication';
import { JobPosting } from './JobPosting';
import { RecruitementProcesse } from './RecruitementProcesse';
import { State } from './State';
import { User } from './User';

export interface Application {
  applicationId?: number;
  jobPostingId?: number;
  applicationDate?: Date;
  userId?: number;
  idState?: number;
  cvPath?: string;
  nameApplication?: string;
  email?: string;
  phoneNumber?: number;
  aiResults?: AiResult[];
  historiqueApplications?: HistoriqueApplication[];
  idStateNavigation?: State;
  jobPosting?: JobPosting;
  recruitementProcesses?: RecruitementProcesse[];
  user?: User;
}
