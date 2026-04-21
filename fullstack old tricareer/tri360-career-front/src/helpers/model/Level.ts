import { Questions } from './Questions';

export interface Level {
  id?: number;
  description: string;
  questions?: Questions;
}
