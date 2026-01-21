
export enum Language {
  ENGLISH = 'EN',
  URDU = 'UR'
}

export interface AnalysisResult {
  anomaliesCount: number;
  clinicalFindings: string;
  urduReport: string;
  englishReport: string;
  imageUri?: string;
}

export type AppView = 'LANDING' | 'DASHBOARD' | 'ANALYSIS' | 'HISTORY' | 'CLINICS' | 'CONSULT' | 'PROFILE';
