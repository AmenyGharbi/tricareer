import { ReponseDetail } from './ReponseDetail';

export interface ReponseValue {
  idReponse?: number;
  idQuestion: number;
  applicationId?: number;
  timeReponse: number;
  application?: any;
  idQuestionNavigation?: any;
  answered: boolean;
  idSession: number;
}

export interface ResponseValueDto {
  responseValuedata: ReponseValue;
  responseDetaildata: ReponseDetail[];
}
