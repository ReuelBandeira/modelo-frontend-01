import { FilterProps } from '@/@types/filter';
import { FilterEnum } from '@/features/Collections/enums/filters';

export const Filter: FilterProps[] = [
  {
    text: FilterEnum.SeacherStatus,
    value: 'CronStatus',
  },
  {
    text: FilterEnum.SearchProduct,
    value: 'Code',
  },
  {
    text: FilterEnum.SearchInstruction,
    value: 'WorInsDocNumber',
  },
  {
    text: FilterEnum.SearchCronId,
    value: 'CronId',
  },
];
