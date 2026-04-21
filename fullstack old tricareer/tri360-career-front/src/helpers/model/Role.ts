import { User } from './User';

export interface Role {
  roleId?: number;

  description: string;

  users?: User[];
}
