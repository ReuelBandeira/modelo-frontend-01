import { api } from '@lib/axios';

type GetValidateItVersionParam = {
  productId: number;
  reviewNumber: number;
  docNumber: string;
};

export async function GetValidateItVersion({
  productId,
  reviewNumber,
  docNumber
}: GetValidateItVersionParam) {
  const { data } = await api.get<boolean>(
    `/CronoanalysisRequest/Validate/${productId}/${reviewNumber}/${docNumber}`
  );

  return { data };
}
