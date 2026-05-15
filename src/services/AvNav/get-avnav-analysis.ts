import { IStudyItemSummaryResponse } from '@/interfaces/AvNav/IAnalysis';
import { api } from '@/lib/axios';

type GetStudyItemSummaryProps = {
  studyId?: number;
};

export const GetStudyItemSummary = async ({
  studyId,
}: GetStudyItemSummaryProps) => {
  try {
    if (!!studyId && studyId !== undefined) {
      const response = await api.get<IStudyItemSummaryResponse>(
        `/AvNavOperation/studyId/${studyId}`
      );
      return response.data;
    }
    return null;
  } catch (e) {
    console.log(e);
  }
};
