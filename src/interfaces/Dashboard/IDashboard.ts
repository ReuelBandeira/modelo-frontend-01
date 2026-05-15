import { CronBuResponse } from '@/@types/reports/chronoanalysis-by-bu';

export interface IDashboard {
  chronoanalysisByBu: number;
  chronoanalysisByResponsible: number;
  chronoanalysisConditionByLob: number;
  chronoanalysisLobByBu: number;
  listChronoanalysisByBu: CronBuResponse[];
  listChronoanalysisByResponsible: {
    dimensions: string[];
    source: ISource[];
  };
  listChronoanalysisConditionByLob: {
    labels: string[];
    values: number[];
  };
  listChronoanalysisLobByBu: {
    labels: string[];
    values: number[];
  };
  qdtBuchronoanalysis?: number;
  qdtResponsibleBuchronoanalysis?: number;
  qdtchronoanalysisAppoved?: number;
}

export interface ISource {
  responsabli: {
    busName: string;
    keyUseName: string;
  };
  concluído: number;
  pendente: number;
}
