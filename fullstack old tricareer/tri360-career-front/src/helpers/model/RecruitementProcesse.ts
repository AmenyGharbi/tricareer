import { Application } from './Application';
import { Comment } from './Comment';
import { Pipline } from './Pipline';
import { Session } from './Session';
import { Status } from './Status';
import { Timeline } from './Timeline';
import { User } from './User';

export interface RecruitementProcesse {
  recruitementProcessId?: number;
  datePlanification?: Date;
  applicationId?: number;
  userId?: number;
  idPosition?: number;
  idStatus?: number;
  deadline?: Date;
  lastUpdateDate?: string;
  dataEva?: Date;
  evaNote?: number;
  evaCommentaire?: string;
  final?: boolean;
  application?: Application;
  comments?: Comment[];
  idPositionNavigation: Pipline;
  idStatusNavigation: Status;
  sessions: Session[];
  timelines: Timeline[];
  user: User;
}
