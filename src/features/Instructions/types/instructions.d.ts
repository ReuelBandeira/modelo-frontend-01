export interface InstructionResponse {
  worInsId: number;
  worInsReviewNumber: number;
  worInsDocNumber: number;
  worInsProductId: number;
  worInsStatus: boolean;
  createdAt: string;
  updatedAt: string | null;
  deletedAt: string | null;
}

export type GetInstructionContent = {
  data: InstructionResponse[];
};
