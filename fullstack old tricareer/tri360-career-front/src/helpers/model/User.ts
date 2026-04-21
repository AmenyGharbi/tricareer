import { Application } from './Application';
import { Examan } from './Examan';
import { RecruitementProcesse } from './RecruitementProcesse';
import { Role } from './Role';
import { Section } from './Section';
import { Suivi } from './Suivi';

export interface User {
  userId?: number;
  name: string;
  prename: string;
  email: string;
  password: string;
  telephone: string;
  adresse: string;
  roleId?: number;
  refreshToken?: string;
  token?: string;
  etat?: string;
  applications?: Application[];
  examen?: Examan[];
  notifications?: Notification[];
  recruitementProcesses?: RecruitementProcesse[];
  role?: Role;
  sections?: Section[];
  suivis?: Suivi[];
}
