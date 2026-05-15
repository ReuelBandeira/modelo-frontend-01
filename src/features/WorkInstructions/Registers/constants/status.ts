import { FilterProps } from '@/@types/filter';
import { StatusEnum } from '@/features/WorkInstructions/Registers/enums/status';

export const Status: FilterProps[] = [
  {
    text: StatusEnum.StatusActiveText,
    value: StatusEnum.StatusActiveValue,
  },
  {
    text: StatusEnum.StatusInactiveText,
    value: StatusEnum.StatusInactiveValue,
  },
];
