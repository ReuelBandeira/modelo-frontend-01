import { ProductResponse } from "../types/products";

import { apiSilent } from '@/lib/axios';

type GetProductParam = {
    id: number;
}

export async function GetProduct({ id }: GetProductParam){
    const response = await apiSilent.get<ProductResponse>(`/Product/${id}`);

    return response.data;
}