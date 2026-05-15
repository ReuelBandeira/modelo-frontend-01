import { ProductResponse } from '@/features/Products/types/products';

export interface WorkInstructionProduct {
  proId: number;
  proBu: string;
  proCode: string;
  proName: string;
  proDescription: string;
  proStatus: boolean;
  proBu: string;
  createdAt: string;
  updatedAt: string | null;
  deletedAt: string | null;
}

export interface WorkInstructionLineType {
  linTypId: number;
  linTypName: string;
  linTypStatus: boolean;
  createdAt: string;
  updatedAt: string | null;
  deletedAt: string | null;
}

export interface WorkInstructionActivity {
  activityId: number;
  activityName: string;
  activityStatus: boolean;
  createdAt: string;
  updatedAt: string | null;
  deletedAt: string | null;
}

export interface WorkInstructionStation {
  worId: number;
  worPosition: number;
  activity: WorkInstructionActivity;
  worActivityId: string;
  worDescription: string;
  // worHC: number;
  worHcLine;
  workEfficiency;
  workYield;
  worFrequency: number;
  worWorInsId: number;
  createdAt: string;
  updatedAt: string | null;
  deletedAt: string | null;
}

export interface WorkInstructionResponse {
  worInsId: number;
  worInsReviewNumber: number;
  worInsDocNumber: string;
  worInsDescription: string;
  worInsProduct: ProductResponse;
  worInsSecondaryProducts: number[];
  worInsLineTypeId: number;
  worHcMonitor: number;
  worHcSupport: number;
  worHcLineSupply: number;
  worHcAreakit: number;
  worInsStatus: false;
  createdAt: string;
  updatedAt: string | null;
  deletedAt: string | null;
  worInsProduct: WorkInstructionProduct;
  worInsLineType: WorkInstructionLineType;
  worInsWorkstations: WorkInstructionStation[];
  worTotalLinerHc: string;
}

export type WorkInstructionContent = {
  data: WorkInstructionResponse[];
  count: number;
  limit: number;
  page: number;
  pages: number;
};

// Para produtos secundários
export interface WorkInstructionWithSecondaryProductsResponse {
  worInsId: number;
  worInsDocNumber: string;
  worInsProductCode: string;
  worInsReviewNumber: number;
  worInsStatus: boolean;
  worInsSecondaryProducts: ProductResponse[];
}

export type WorkInstructionWithSecondaryProductsContent = {
  data: WorkInstructionWithSecondaryProductsResponse;
  count: number;
  limit: number;
  page: number;
  pages: number;
};