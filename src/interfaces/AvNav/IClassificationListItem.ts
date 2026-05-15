export interface IClassificationListItem {
  workZone: string;
  operationType: string;
  id: number;
  studyId: number;
  typeOperation: string;
  classification: number;
  workArea: number;
  description: string;
  startTimeFormatted: string;  
  endTimeFormatted: string;  
  totalTimeFormatted: string;
  startTime: string;  
  endTime: string;    
  totalTime: string;  
  createdAt: string;  
  updatedAt: string | null;
  deletedAt: string | null;
  chronoanalysisStudyModel: any | null; 
}