import { Examan } from './Examan';
import { RecruitementProcesse } from './RecruitementProcesse';
import { ReponseValue } from './ReponseValue';

export interface Session {
  encryptedSessinId?: string;
  sessionId: number;
  createdAt: Date;
  expiresAt: Date;
  examnId?: number;
  applicationId?: number;
  sessionState?: boolean;
  recruitementProcessId?: number;
  examan?: Examan;
  recruitementProcess?: RecruitementProcesse;
  reponseValues?: ReponseValue[];
}
