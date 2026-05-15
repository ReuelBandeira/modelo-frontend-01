import { api } from '@lib/axios';

type GetValidationProductByReviewNumberParam = {
  productId: string;
  documentNumber: string;
  reviewNumber: string;
};

export async function GetValidationProductByReviewNumber({
  productId,
  documentNumber,
  reviewNumber,
}: GetValidationProductByReviewNumberParam) {
  const { data } = await api.get<any>(
    `/ConfigWorkInstruction/${productId}/${reviewNumber}/${documentNumber}`
  );
  
  return { data };
}
