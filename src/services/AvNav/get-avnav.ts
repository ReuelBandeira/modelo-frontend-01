import { IAvnavListResponse } from '@/interfaces/AvNav/IAvnavList';
import { api } from '@/lib/axios';

type GetAvnavProps = {
  id?: number;
};

export const GetAvanav = async ({ id }: GetAvnavProps) => {
  try {
    if (!!id && id != undefined) {
      const response = await api.get<IAvnavListResponse>(
        `/AvNavStudy/${id}`
      );
      return response.data;
    }
    return null;
  } catch (e) {
    console.log(e);
    return null; 
  }
};
