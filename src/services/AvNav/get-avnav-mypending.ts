import { api } from "@/lib/axios";

interface IAvnavPendencies {
    page: number | undefined;
    limit: number | undefined;
    Status?: number;
    CronId?: number;
    AvNavId?: number;
    WorkInsDocNumber?: string;

}


export const GetAvnavMyPendings = async ({page,limit, Status, AvNavId, CronId, WorkInsDocNumber}: IAvnavPendencies) => {

        const {data, headers} = await api.get("/AvNavStudy/user-pending", {
            params: {
               Status,
               AvNavId,
               CronId,
               WorkInsDocNumber
            }, 
            headers: {
                'X-Page-Number': `${page ?? 1}`,
                'X-Page-Size': limit,
            }
        })

        return {
            data,
            count: parseInt(headers['x-total-count']),
            limit: parseInt(headers['x-page-size']),
            page: parseInt(headers['x-current-page']) - 1,
            pages: parseInt(headers['x-total-pages']),
        }



}