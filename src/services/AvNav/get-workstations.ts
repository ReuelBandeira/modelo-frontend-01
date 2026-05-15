import { IWorkstationAvnav } from "@/interfaces/AvNav/IWorkstations"
import { apiSilent } from "@/lib/axios"

export type GetWorkstationParam = {
    cronId: number,
    page?: number | undefined;
    limit?: number | undefined;
}

// export const GetWorkstation = async ({
//   cronId,
//   page,
//   limit,
// }: GetWorkstationParam): Promise<IWorkstationAvnavContent> => {
//   const { data, headers } = await apiSilent.get<IWorkstationAvnav[]>(
//     `WorkInstruction/${cronId}/study`,
//     {
//       headers: { 'X-Page-Number': `${page ?? 1}`, 'X-Page-Size': limit },
//     }
//   );

//   return {
//     data,
//     count: parseInt(headers['x-total-count']),
//     limit: parseInt(headers['x-page-size']),
//     page: parseInt(headers['x-current-page']) - 1,
//     pages: parseInt(headers['x-total-pages']),
//   };
// };

export const GetWorkstation = async ({
  cronId,
}: GetWorkstationParam): Promise<IWorkstationAvnav[]> => {
  const { data } = await apiSilent.get<IWorkstationAvnav[]>(
    `WorkInstruction/${cronId}/study`
  );

  return data;
};