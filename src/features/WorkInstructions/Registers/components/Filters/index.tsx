import { yupResolver } from '@hookform/resolvers/yup';
import { useMemo } from 'react';
import { useForm, useFormState } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import * as yup from 'yup';

import SearchIcon from '@mui/icons-material/SearchOutlined';

import { FilterContent } from '@components/FilterContent';
import { Filter } from '@features/WorkInstructions/Registers/constants/filter';
import { Status } from '@features/WorkInstructions/Registers/constants/status';

import { FilterEnum, FormLabelEnum } from '@features/WorkInstructions/Registers/enums/filter';
import { StatusEnum } from '@features/WorkInstructions/Registers/enums/status';
import { ValidationFilterEnum } from '@features/WorkInstructions/Registers/enums/validations';

import { Input } from '@/components/UI/Input';
import { Select } from '@/components/UI/Select';
import { Button, Content, Footer, Form } from './styles';

const filtersSchema = yup.object({
  filter: yup.string().required(),
  [FilterEnum.ProductValue]: yup.string().when('filter', {
    is: FilterEnum.ProductValue,
    then: (schema) => schema.required(ValidationFilterEnum.ProductRequired),
    otherwise: (schema) => schema,
  }),
  [FilterEnum.DocumentNumberValue]: yup.string().when('filter', {
    is: FilterEnum.DocumentNumberValue,
    then: (schema) => schema.required(ValidationFilterEnum.DocumentNumberRequired),
    otherwise: (schema) => schema,
  }),
  status: yup
    .string()
    .oneOf([StatusEnum.StatusActiveValue, StatusEnum.StatusInactiveValue, ''])
    .when('filter', {
      is: FilterEnum.StatusValue,
      then: (schema) => schema.required(ValidationFilterEnum.StatusRequired),
      otherwise: (schema) => schema,
    }),
});

export type FiltersSchema = yup.InferType<typeof filtersSchema>;

export function WorkInstructionRegistersFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filterProduct = searchParams.get(FilterEnum.ProductValue);
  const filterDocumentNumber = searchParams.get(FilterEnum.DocumentNumberValue);
  const filterITReview = searchParams.get(FilterEnum.ITReviewValue);
  const filterStatus = searchParams.get(FilterEnum.StatusValue);

  const { handleSubmit, control, watch } = useForm<FiltersSchema>({
    resolver: yupResolver(filtersSchema),
    values: {
      filter: filterProduct
        ? FilterEnum.ProductValue
        : filterDocumentNumber
          ? FilterEnum.DocumentNumberValue
          : filterITReview
            ? FilterEnum.ITReviewValue
            : filterStatus
              ? FilterEnum.StatusValue
              : '',
      [FilterEnum.ProductValue]: filterProduct ?? '',
      [FilterEnum.DocumentNumberValue]:
        filterDocumentNumber !== null && !Number.isNaN(filterDocumentNumber)
          ? filterDocumentNumber
          : '',
      status:
        filterStatus === StatusEnum.StatusActiveValue
          ? StatusEnum.StatusActiveValue
          : filterStatus === StatusEnum.StatusInactiveValue
            ? StatusEnum.StatusInactiveValue
            : '',
    },
  });

  const optionsFilter = useMemo(() => {
    return Filter;
  }, []);

  const optionsStatus = useMemo(() => {
    return Status;
  }, []);

  function handleFilter({ product, status, ...rest }: FiltersSchema) {
    setSearchParams((state: any) => {
      if (product) {
        state.set(FilterEnum.ProductValue, product);
      } else {
        state.delete(FilterEnum.ProductValue);
      }

      if (rest['document-number']) {
        state.set(FilterEnum.DocumentNumberValue, rest['document-number'].toString());
      } else {
        state.delete(FilterEnum.DocumentNumberValue);
      }

      if (status) {
        state.set(FilterEnum.StatusValue, status);
      } else {
        state.delete(FilterEnum.StatusValue);
      }

      state.set('page', '1');

      return state;
    });
  }

  function handleRemoveFilter(
    filter:
      | FilterEnum.ProductValue
      | FilterEnum.DocumentNumberValue
      | FilterEnum.ITReviewValue
      | FilterEnum.StatusValue
  ) {
    setSearchParams((state: any) => {
      if (filter === FilterEnum.ProductValue) {
        state.delete(FilterEnum.ProductValue);
      }

      if (filter === FilterEnum.DocumentNumberValue) {
        state.delete(FilterEnum.DocumentNumberValue);
      }

      if (filter === FilterEnum.ITReviewValue) {
        state.delete(FilterEnum.ITReviewValue);
      }

      if (filter === FilterEnum.StatusValue) {
        state.delete(FilterEnum.StatusValue);
      }

      state.set('page', '1');

      return state;
    });
  }

  const selectedFilter = watch('filter');

  function ProductController() {
    return (
      <Input<FiltersSchema>
        id="search-for-product"
        control={control}
        controlName="product"
        disabled={!selectedFilter}
        label={FormLabelEnum.Search}
        formType="filter"
      />
    );
  }

  function DocumentNumberController() {
    return (
      <Input<FiltersSchema>
        id="search-for-document-number"
        control={control}
        controlName="document-number"
        disabled={!selectedFilter}
        label={FormLabelEnum.Search}
        formType="filter"
      />
    );
  }

  function StatusController() {
    return (
      <Select<FiltersSchema>
        id="status"
        control={control}
        controlName="status"
        disabled={!selectedFilter}
        label={FormLabelEnum.Status}
        options={optionsStatus}
        formType="filter"
      />
    );
  }

  const FilterToShow = {
    '': <ProductController />,
    [FilterEnum.ProductValue]: <ProductController />,
    [FilterEnum.DocumentNumberValue]: <DocumentNumberController />,
    [FilterEnum.StatusValue]: <StatusController />,
  } as const;

  function SubmitButton() {
    const { isValid } = useFormState({ control });
    return (
      <Button buttonType="circle" variant="contained" type="submit" disabled={!isValid}>
        <SearchIcon />
      </Button>
    );
  }

  return (
    <Content>
      <Form onSubmit={handleSubmit(handleFilter)}>
        <Select<FiltersSchema>
          id="filters"
          control={control}
          controlName="filter"
          label={FormLabelEnum.Filter}
          options={optionsFilter}
          formType="filter"
        />

        {FilterToShow[selectedFilter as keyof typeof FilterToShow]}

        <SubmitButton />
      </Form>

      <Footer
        $isVisible={!!(filterProduct || filterDocumentNumber || filterITReview || filterStatus)}
      >
        {filterProduct && (
          <FilterContent
            field={FilterEnum.ProductText}
            value={filterProduct}
            onClose={() => handleRemoveFilter(FilterEnum.ProductValue)}
          />
        )}

        {filterDocumentNumber && (
          <FilterContent
            field={FilterEnum.DocumentNumberText}
            value={filterDocumentNumber}
            onClose={() => handleRemoveFilter(FilterEnum.DocumentNumberValue)}
          />
        )}

        {filterITReview && (
          <FilterContent
            field={FilterEnum.ITReviewText}
            value={filterITReview}
            onClose={() => handleRemoveFilter(FilterEnum.ITReviewValue)}
          />
        )}

        {filterStatus && (
          <FilterContent
            field={FilterEnum.StatusText}
            value={filterStatus}
            onClose={() => handleRemoveFilter(FilterEnum.StatusValue)}
            conditions={{
              [StatusEnum.StatusActiveValue]: StatusEnum.StatusActiveText,
              [StatusEnum.StatusInactiveValue]: StatusEnum.StatusInactiveText,
            }}
          />
        )}
      </Footer>
    </Content>
  );
}
