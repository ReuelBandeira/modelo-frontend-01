export interface ProductResponse {
  proId: number;
  businessUnit: BusinessUnit;
  proCode: string;
  proName: string;
  proDescription: string;
  proStatus: boolean;
  createdAt: string;
  updatedAt: string | null;
  deletedAt: string | null;
}

export type GetProductContent = {
  data: ProductResponse[];
  count: number;
  limit: number;
  page: number;
  pages: number;
};

export type BusinessUnit = {
  busId: number;
  busAcronym: string;
  busName: string;
};
