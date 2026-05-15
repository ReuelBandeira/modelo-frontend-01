import { IClassificationListItem } from '@/interfaces/AvNav/IClassificationListItem';
import { api } from '@/lib/axios';

type GetChronoanalysisStudyItemProps = {
  page?: number | undefined;
  limit?: number | undefined;
  studyId: number;
  actions?: boolean;
  pagination?: boolean;
  sortOrder?: 'asc' | 'desc';
  orderBy?: string;
};

export const GetChronoanalysisStudyItem = async ({
  page,
  limit,
  studyId,
  actions,
  pagination,
  sortOrder,
  orderBy,
}: GetChronoanalysisStudyItemProps) => {
  try {
    if (!studyId) {
      throw new Error('StudyId é obrigatório');
    }

    let url = `/AvNavOperation?StudyId=${studyId}`;
    if (actions === true || actions === false) url += `&Actions=${actions}`;
    if (pagination) url += `&Pagination=${pagination}`;
    if (sortOrder) url += `&SortOrder=${sortOrder}`;
    if (orderBy) url += `&OrderBy=${orderBy}`;

    const response = await api.get<IClassificationListItem[]>(url, {
       headers: {
                'X-Page-Number': `${page ?? 1}`,
                'X-Page-Size': limit,
            }
    });

    return response.data;
  } catch (e) {
    console.error('Erro ao buscar ChronoanalysisStudyItem:', e);
    return null;
  }
};
