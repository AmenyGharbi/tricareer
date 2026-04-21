import { RecruitementProcesse } from './RecruitementProcesse';

export interface Status {
  idStatus?: number;
  nameStatus: string;
  colorS: string;
  recruitementProcesses?: RecruitementProcesse[];
}
