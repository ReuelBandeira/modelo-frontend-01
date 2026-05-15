import { InstructionResponse } from '../types/instructions';

import { api } from '@/lib/axios';

type GetInstructionParam = {
    id: number;
}

export async function GetInstruction({ id }: GetInstructionParam){
    const response = await api.get<InstructionResponse>(
      `/ConfigWorkInstruction/${id}`
    );

    return response.data;
}