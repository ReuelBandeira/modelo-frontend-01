import {
  GetInstructionContent,
  InstructionResponse,
} from '@/features/Instructions/types/instructions';

import { api } from '@lib/axios';

type GetInstructionsHeaders = {
  codProd: string;
};

export async function GetInstructions({
  codProd,
}: GetInstructionsHeaders): Promise<GetInstructionContent> {
  const { data } = await api.get<InstructionResponse[]>(
    '/ConfigWorkInstruction/product',
    {
      params: {
        WorInsProductCode: codProd,
      },
    }
  );

  return {
    data,
  };
}
