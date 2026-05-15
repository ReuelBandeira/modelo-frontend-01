import { api } from "@/lib/axios"


interface IChronoStudy {
    avnavId: number,
    status: number,
    
}

export async function saveChronoStudy ({avnavId, status }: IChronoStudy) {

    const response = await api.put(`/AvNavStudy/Status/${avnavId}/${status}`, {
        avnavId,
        status
    },
)

    return response.data
}