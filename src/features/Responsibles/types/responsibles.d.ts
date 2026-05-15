export interface ResponsibleResponse {
  keyUseId: number;
  keyUsePreferredUsername: string;
  keyUseName: string;
  keyUseEmail?: string;
}

export type GetResponsibleContent = {
  data: ResponsibleResponse[];
  count: number;
  limit: number;
  page: number;
  pages: number;
};