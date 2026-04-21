import { RecruitementProcesse } from './RecruitementProcesse';

export interface Comment {
  id?: number;
  recruitementProcessId: number;
  text: string;
  RecruitementProcess?: RecruitementProcesse;
}
