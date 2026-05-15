import {
  WorkstationListFiltersEnum,
  WorkstationListHeaderEnum,
} from '@/features/WorkInstructions/Form/enums/list';

export enum FilterEnum {
  ProductText = WorkstationListHeaderEnum.Product,
  ProductValue = 'product',
  DocumentNumberText = WorkstationListHeaderEnum.DocumentNumber,
  DocumentNumberValue = 'document-number',
  ITReviewText = WorkstationListHeaderEnum.ITReview,
  ITReviewValue = 'it-review',
  StatusText = WorkstationListHeaderEnum.Status,
  StatusValue = 'status',
}

export enum FormLabelEnum {
  Filter = WorkstationListFiltersEnum.Filter,
  Search = WorkstationListFiltersEnum.Search,
  Status = WorkstationListFiltersEnum.Status,
}
