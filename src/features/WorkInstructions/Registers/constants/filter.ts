import { FilterProps } from '@/@types/filter';
import { FilterEnum } from '@/features/WorkInstructions/Registers/enums/filter';

export const Filter: FilterProps[] = [
  {
    text: FilterEnum.ProductText,
    value: FilterEnum.ProductValue,
  },
  {
    text: FilterEnum.DocumentNumberText,
    value: FilterEnum.DocumentNumberValue,
  },
  {
    text: FilterEnum.StatusText,
    value: FilterEnum.StatusValue,
  },
];
