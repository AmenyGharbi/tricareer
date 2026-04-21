export interface Questions {
  idQuestion: number;
  nameQuestion: string;
  durée: number;
  score: string;
  idSection: number;
  idLevel: number;
  active: boolean;
  answers: any[];
  detailsExamen: any[];
  idLevelNavigation: any;
  idSectionNavigation: any;
  reponseValues: any;
}
