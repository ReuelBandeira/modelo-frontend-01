import { IDashboard } from "@/interfaces/Dashboard/IDashboard";

export const mockDataIDashboard: IDashboard = {
  chronoanalysisByBu: 5,
  chronoanalysisByResponsible: 8,
  chronoanalysisConditionByLob: 3,
  chronoanalysisLobByBu: 6,
  listChronoanalysisByBu: [],
  listChronoanalysisByResponsible: {
    dimensions: ['responsável', 'concluído', 'pendente'],
    source: [
      {
        responsabli: {
          busName: 'BU SP',
          keyUseName: 'João Silva',
        },
        concluído: 10,
        pendente: 2,
      },
    ],
  },
  listChronoanalysisConditionByLob: {
    labels: ['Condição A', 'Condição B'],
    values: [4, 6],
  },
  listChronoanalysisLobByBu: {
    labels: ['BU1', 'BU2'],
    values: [7, 3],
  },
  qdtBuchronoanalysis: 15,
  qdtResponsibleBuchronoanalysis: 20,
  qdtchronoanalysisAppoved: 30,
};
