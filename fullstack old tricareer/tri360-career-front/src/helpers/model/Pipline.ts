import { RecruitementProcesse } from './RecruitementProcesse';

export interface Pipline {
  id?: number;
  namePipline: string;
  active?: boolean;
  recruitementProcesses?: RecruitementProcesse[];
}
