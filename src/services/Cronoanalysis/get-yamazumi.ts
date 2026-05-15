import { api } from '@/lib/axios';

export interface AvNavOperation {
  id: number;
  typeOperation: string;
  classification: number;
  workArea: number;
  totalTime: number;
}

export interface BarChartYamazumi {
  cronId: number;
  workId: number;
  avnavOperations: AvNavOperation[];
  isBottleneck: boolean;
  isAvnav: boolean;
  totalTime: number;
}

export interface PieChartYamazumi {
  av: number | null;
  nav: number | null;
  waste: number | null;
}

export interface YamazumiResponse {
  barChart: BarChartYamazumi;
  pieChart: PieChartYamazumi;
}

export const getYamazumiByCronId = async (
  cronId: number
): Promise<YamazumiResponse[]> => {
  const { data } = await api.get<YamazumiResponse[]>(
    `CronoanalysisRequest/yamazumi/${cronId}`
  );

  return data;
};