import { api } from "@/lib/axios"


interface IUpdateMask {
    maskType: number,
    avnavId: number,
}

export async function updateMask ({avnavId, maskType }: IUpdateMask) {

    const response = await api.put(`/AvNavStudy/switch-mask`, {
        avnavId,
        maskType
    },
        {
            params: {avnavId, maskType}
        }
)

    return response.data
}