import { SelectAutocomplete } from '@/components/UI/Autocomplete';
import { Card } from '@/components/UI/Card';
import { Input } from '@/components/UI/Input';
import { SelectMultiple } from '@/components/UI/SelectMultiple';
// import { SelectMultiple } from '@/components/UI/SelectMultiple';
import { Textarea } from '@/components/UI/Textarea';
import { TablesEnum } from '@/features/Cronoanalysis/enums/tables';
import { ProductResponse } from '@/features/Products/types/products';
import {
  CreateFormWorkInstructionSchema,
  DuplicatedWorkInstructions,
} from '@/features/WorkInstructions/Form/constants/form';
import {
  DataLabelsEnum,
  DataTitleEnum,
  DataValidationsEnum,
} from '@/features/WorkInstructions/Form/enums';
import { FeedbacksEnum } from '@/features/WorkInstructions/Form/enums/feedbacks';
import {
  getLineTypes,
  GetLineTypesParam,
} from '@/features/WorkInstructions/services/get-line-types';
import { GetValidationProductByReviewNumber } from '@/features/WorkInstructions/services/get-product-by-review-number';
import { LineTypeResponse } from '@/features/WorkInstructions/types';
import { WorkInstructionResponse } from '@/features/WorkInstructions/types/work-instruction';
import { useDebounce } from '@/hooks/useDebounce';
import { useEnsurePaginatedItemLoaded } from '@/hooks/useEnsurePaginatedItemLoaded';
import { IBUResponse } from '@/interfaces/BU/IBU';
import { BuResponse } from '@/interfaces/Cronoanalysis/IBus';
import { GetBUs, GetBusParam } from '@/services/get-bus';
import { GetProductsByBU, GetProductsByBuParam } from '@/services/get-products-by-bu';
import { handleGetOptions } from '@/utils/handleGetOptionsPaginated';
import { Grid2 } from '@mui/material';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
// import { t } from 'i18next';
import { useCallback, useEffect, useState } from 'react';
import { useFormContext, useWatch } from 'react-hook-form';
// import { useTranslation } from 'react-i18next';

export interface InstructionDataProps {
  isLoadingEditData?: boolean;
  isSaving?: boolean;
  addDuplicatedReviewNumber: (data: DuplicatedWorkInstructions) => void;
  workInstruction?: WorkInstructionResponse | undefined;
  isEdit?: boolean;
  isDuplicate?: boolean;
}

export function InstructionData({
  isLoadingEditData,
  isSaving,
  addDuplicatedReviewNumber,
  workInstruction,
  isEdit,
}: InstructionDataProps) {
  // const { t } = useTranslation();
  const { control, watch, setValue, setError, clearErrors } =
    useFormContext<CreateFormWorkInstructionSchema>();
  const [searchReviewNumber, setSearchReviewNumber] = useState('');
  const [searchDocumentNumber, setSearchDocumentNumber] = useState('');
  const [searchBus, setSearchBus] = useState('');
  const [searchProducts, setSearchProducts] = useState('');
  // const [searchSecondaryProducts, setSearchSecondaryProducts] = useState('');
  const [searchLineType, setSearchLineType] = useState('');

  const buField = useWatch({ control, name: 'bu' });
  const productField = useWatch({ control, name: 'product' });

  useEffect(() => {
    if (!workInstruction) return;
    setSearchReviewNumber(workInstruction.worInsReviewNumber.toString());
    setSearchDocumentNumber(workInstruction.worInsDocNumber.toString());

    if (isEdit === undefined) {
      setSearchReviewNumber('');
    }

    if (isEdit && workInstruction.worInsProduct) {
      setValue('product', workInstruction.worInsProduct.proId.toString());
    }
  }, [workInstruction, isEdit, setValue]);

  const productId = watch('product');

  const {
    data: bus,
    isLoading: isLoadingBus,
    isFetchingNextPage: isFetchingBus,
    fetchNextPage: fetchNextPageBus,
    hasNextPage: hasNextPageBus,
  } = useInfiniteQuery({
    queryKey: ['Bus-List', searchBus],
    queryFn: ({ pageParam = 0 }) =>
      handleGetOptions<GetBusParam, IBUResponse>({
        pageParam,
        fetchOptions: GetBUs,
        params: { page: pageParam, limit: 10, bu: searchBus },
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage: any) => lastPage.nextPage,
  });

  const {
    data: products,
    isLoading: isLoadingProducts,
    isFetchingNextPage: isFetchingProducts,
    fetchNextPage: fetchNextPageProducts,
    hasNextPage: hasNextPageProducts,
  } = useInfiniteQuery({
    queryKey: ['Products-List', searchProducts, buField],
    queryFn: ({ pageParam = 0 }) =>
      handleGetOptions<GetProductsByBuParam, ProductResponse>({
        pageParam,
        fetchOptions: GetProductsByBU,
        params: { page: pageParam, limit: 10, busId: buField, name: searchProducts },
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage: any) => lastPage.nextPage,
    enabled: !!buField && !isEdit
  });

  // const {
  //   data: secondaryProducts,
  //   isLoading: isLoadingSecondaryProducts,
  //   isFetchingNextPage: isFetchingSecondaryProducts,
  //   fetchNextPage: fetchNextPageSecondaryProducts,
  //   hasNextPage: hasNextPageSecondaryProducts,
  // } = useInfiniteQuery({
  //   queryKey: ['Secondary-Products-List', searchSecondaryProducts, buField, productField],
  //   queryFn: ({ pageParam = 0 }) => handleGetOptions<GetProductsByBuParam, ProductResponse>({
  //     pageParam,
  //     fetchOptions: GetProductsByBU,
  //     params: { page: pageParam, limit: 10, busId: buField, proId: productField, name: searchSecondaryProducts },
  //   }),
  //   initialPageParam: 1,
  //   getNextPageParam: (lastPage: any) => lastPage.nextPage,
  //   enabled: !!buField && !!productField && !isEdit,
  // });

  const { data: secondaryProducts } = useQuery({
    queryKey: ['Secondary-Products-List', buField, productField],
    queryFn: () =>
      GetProductsByBU({
        limit: 1000,
        page: 1,
        busId: buField,
        proId: productField,
      }),
    enabled: !!productField && !isEdit,
  });

  useEnsurePaginatedItemLoaded<ProductResponse>(
    productField,
    products?.pages || [],
    'proId',
    fetchNextPageProducts,
    hasNextPageProducts
  );

  if (!isEdit)
    useEnsurePaginatedItemLoaded<IBUResponse>(
      buField,
      bus?.pages || [],
      'busId',
      fetchNextPageBus,
      hasNextPageBus
    );

  //Elian: blur do campo BU perde modifica temporariamente searchBus, limpando os campos dependentes
  // useEffect(() => {
  //   // adicionado searchBus para limpar campo de produto principal
  //   if (!buField || searchBus) {
  //     setValue('product', '');
  //     setValue('secondaryProduct', []);
  //   }
  // }, [buField, searchBus, setValue]);

  useEffect(() => {
    if (!productField && !buField) {
      setValue('secondaryProduct', []);
    }
  }, [buField, productField, setValue]);

  const handleValidationWorkInstruction = useCallback(
    async (productId: string, documentNumber: string, reviewNumber: string): Promise<void> => {
      try {
        const result = await GetValidationProductByReviewNumber({
          productId,
          documentNumber,
          reviewNumber,
        });

        const isRegistered = result.data.length > 0;
        const existing = result.data[0];
        const reviewNumberAsNumber = Number(reviewNumber);
        const lastReviewNumber = workInstruction?.worInsReviewNumber ?? null;

        if (isRegistered && existing.message === undefined) {
          setError('reviewNumber', {
            type: 'manual',
            message: existing.worInsStatus
              ? DataValidationsEnum.Duplicated
              : DataValidationsEnum.Revision,
          });

          addDuplicatedReviewNumber({
            documentNumber,
            product: productId.toString(),
            duplicatedReview: reviewNumber,
            isWorInsStatus: existing.worInsStatus,
            hasUndefinedMessage: true,
          });

          return;
        }

        if (lastReviewNumber !== null) {
          if (!!isRegistered && reviewNumberAsNumber < lastReviewNumber) {
            setError('reviewNumber', {
              type: 'manual',
              message: DataValidationsEnum.MinRevision,
            });

            return;
          }
        }
        // ✅ 3. Caso contrário, limpa o erro (somente se não entrou em nenhum if acima) NÃO DEU CERTO
        if (!isEdit) clearErrors('reviewNumber');
      } catch (error) {
        // ignore
      }
    },
    []
  );

  const debouncedValidate = useDebounce(handleValidationWorkInstruction, 100, [
    handleValidationWorkInstruction,
  ]);

  useEffect(() => {
    const hasSearchData =
      searchReviewNumber !== '' &&
      searchDocumentNumber !== '' &&
      ![null, undefined, ''].includes(productId);

    if (!workInstruction) {
      if (hasSearchData) debouncedValidate(productId, searchDocumentNumber, searchReviewNumber);
    } else {
      const AreNotIquals =
        searchReviewNumber !== workInstruction.worInsReviewNumber.toString() ||
        searchDocumentNumber !== workInstruction.worInsDocNumber ||
        Number(productId) !== workInstruction.worInsProduct.proId;

      if (isEdit === undefined && hasSearchData)
        debouncedValidate(productId, searchDocumentNumber, searchReviewNumber);
      else if (hasSearchData && AreNotIquals)
        debouncedValidate(productId, searchDocumentNumber, searchReviewNumber);
    }
  }, [workInstruction, productId, searchDocumentNumber, searchReviewNumber, debouncedValidate]);

  const {
    data: lineTypes,
    isLoading: isLoadingLineTypes,
    isFetchingNextPage: isFetchingLineTypes,
    fetchNextPage: fetchNextPageLineTypes,
    hasNextPage: hasNextPageLineTypes,
  } = useInfiniteQuery({
    queryKey: ['LineTypes-List', searchLineType],
    queryFn: ({ pageParam = 0 }) =>
      handleGetOptions<GetLineTypesParam, LineTypeResponse>({
        pageParam,
        fetchOptions: getLineTypes,
        params: { page: pageParam, limit: 10, name: searchLineType },
      }),
    initialPageParam: 1,
    getNextPageParam: (lastPage: any) => lastPage.nextPage,
  });

  return (
    <Card title={DataTitleEnum.Title}>
      <Grid2 container columnSpacing={3}>
        <Grid2 size={{ md: 4, sm: 6, xs: 12 }}>
          <SelectAutocomplete<CreateFormWorkInstructionSchema>
            id="select-bu"
            control={control}
            controlName="bu"
            label="BU"
            value={searchBus}
            noOptionsText={!isLoadingBus ? FeedbacksEnum.NoOptions : 'Buscando'}
            defaultValue={1}
            freeSolo={isLoadingBus}
            disabled={!!isLoadingEditData || !!isSaving || isEdit}
            hasCleanButton={!isEdit}
            pagination={{
              onLoadMore: fetchNextPageBus,
              hasMoreData: hasNextPageBus,
              isLoading: isLoadingBus || isFetchingBus,
            }}
            onInputChange={(value) => setSearchBus(value)}
            options={[
              ...(isEdit && workInstruction
                ? [
                    {
                      value: workInstruction.worInsProduct.businessUnit.busId.toString(),
                      text:
                        workInstruction.worInsProduct.businessUnit.busAcronym +
                        ' - ' +
                        workInstruction.worInsProduct.businessUnit.busName,
                    },
                  ]
                : []),
              ...(bus?.pages?.flatMap((page: any) =>
                page.data.map((item: BuResponse) => ({
                  value: item.busId.toString(),
                  text: `${item.busAcronym} - ${item.busName}`,
                }))
              ) || []),
            ]}
          />
        </Grid2>
        <Grid2 size={{ md: 4, sm: 6, xs: 12 }}>
          <SelectAutocomplete<CreateFormWorkInstructionSchema>
            // adicionado para limpar campo de produto principal
            key={String(buField)}
            id="select-product"
            control={control}
            controlName="product"
            label={DataLabelsEnum.Product}
            // comentado para limpar campo de produto principal
            // value={searchProducts}
            noOptionsText={!isLoadingProducts && !isEdit ? FeedbacksEnum.NoOptions : 'Buscando'}
            freeSolo={isLoadingProducts}
            disabled={!!!buField || !!isLoadingEditData || !!isSaving || isEdit}
            hasCleanButton={!isEdit}
            pagination={{
              onLoadMore: fetchNextPageProducts,
              hasMoreData: hasNextPageProducts,
              isLoading: isLoadingProducts || isFetchingProducts,
            }}
            onInputChange={(value) => setSearchProducts(value)}
            dependentItem={buField}
            options={[
              // antes estava assim:
              //  ...(productField && workInstruction && !isEdit
              ...(workInstruction?.worInsProduct
                ? [
                    {
                      value: workInstruction.worInsProduct.proId.toString(),
                      text:
                        workInstruction.worInsProduct.proCode +
                        ' - ' +
                        workInstruction.worInsProduct.proName,
                    },
                  ]
                : []),
              ...(products?.pages?.flatMap((page: any) =>
                page.data.map((item: ProductResponse) => ({
                  value: item.proId.toString(),
                  text: `${item.proCode} - ${item.proName}`,
                }))
              ) || []),
            ]}
          />
        </Grid2>
        {/* <Grid2 size={{ md: 4, sm: 6, xs: 12 }}>
          <SelectAutocomplete<CreateFormWorkInstructionSchema>
            // key={String(productField)}
            // dependentItem={productField}
            id='select-secondary-product'
            control={control}
            controlName='secondaryProduct'
            label={DataLabelsEnum.SecondaryProduct}
            noOptionsText={!isLoadingSecondaryProducts && !isEdit ? FeedbacksEnum.NoOptions : 'Buscando'}
            freeSolo={isLoadingSecondaryProducts}
            disabled={!!!buField || !!!productField || !!isLoadingEditData || !!isEdit }
            hasCleanButton={!isEdit}
            pagination={{
              onLoadMore: fetchNextPageSecondaryProducts,
              hasMoreData: hasNextPageSecondaryProducts,
              isLoading: isLoadingSecondaryProducts || isFetchingSecondaryProducts,
            }}
            onInputChange={(value) => setSearchSecondaryProducts(value)}
            options={[
              ...(secondaryProducts?.pages?.flatMap((page: any) =>
                page.data.map((item: ProductResponse) => ({
                  value: item.proId.toString(),
                  text: `${item.proCode} - ${item.proName}`,
                }))
              ) || []),
            ]}
          />
        </Grid2> */}
        {!isEdit && (
          <Grid2 size={{ md: 4, sm: 6, xs: 12 }}>
            <SelectMultiple<CreateFormWorkInstructionSchema>
              id="select-secondary-products"
              controlId="secondary-products-select-control"
              control={control}
              controlName="secondaryProduct"
              label={DataLabelsEnum.SecondaryProduct}
              disabled={
                !!!buField || !!!productField || !!isLoadingEditData || !!isSaving || isEdit
              }
              canShowTags
              options={
                secondaryProducts
                  ? secondaryProducts.data.map((prod) => ({
                      value: prod.proId,
                      text: `${prod.proCode} - ${prod.proName}`,
                    }))
                  : []
              }
            />
          </Grid2>
        )}
        <Grid2 size={{ md: 4, sm: 6, xs: 12 }}>
          <Input<CreateFormWorkInstructionSchema>
            id="input-document-number"
            control={control}
            controlName="documentNumber"
            label={DataLabelsEnum.DocumentNumber}
            slotProps={{ input: { maxLength: 20 } }}
            // formatData={{ pattern: /[^a-zA-Z0-9.]/g }}
            formatData={{ pattern: / /g }}
            disabled={!!isLoadingEditData || !!isSaving || isEdit}
            hasCleanButton={!isEdit}
            onInputChange={(value) => setSearchDocumentNumber(value)}
          />
        </Grid2>
        <Grid2 size={{ md: !isEdit ? 4 : 6, sm: 6, xs: 12 }}>
          <Input<CreateFormWorkInstructionSchema>
            id="input-review-number"
            control={control}
            controlName="reviewNumber"
            label={TablesEnum.ITReview}
            slotProps={{ input: { maxLength: 10 } }}
            formatData={{ pattern: /\D/g }}
            // disabled={!!isLoadingEditData || !!isSaving || isEdit}
            hasCleanButton={true}
            onInputChange={(value) => setSearchReviewNumber(value)}
          />
        </Grid2>
        <Grid2 size={{ md: !isEdit ? 4 : 6, sm: 6, xs: 12 }}>
          <SelectAutocomplete<CreateFormWorkInstructionSchema>
            id="select-line-type"
            control={control}
            controlName="lineType"
            label={DataLabelsEnum.LineType}
            value={searchLineType}
            noOptionsText={!isLoadingLineTypes ? FeedbacksEnum.NoOptions : 'Buscando'}
            defaultValue={1}
            freeSolo={isLoadingLineTypes}
            disabled={!!isLoadingEditData || !!isSaving || isEdit}
            hasCleanButton={!isEdit}
            pagination={{
              onLoadMore: fetchNextPageLineTypes,
              hasMoreData: hasNextPageLineTypes,
              isLoading: isLoadingLineTypes || isFetchingLineTypes,
            }}
            onInputChange={(value) => setSearchLineType(value)}
            options={[
              ...(isEdit && workInstruction
                ? [
                    {
                      value: workInstruction.worInsLineType.linTypId.toString(),
                      text: workInstruction.worInsLineType.linTypName,
                    },
                  ]
                : []),
              ...(lineTypes?.pages.flatMap((page: any) =>
                page.data.map((line: LineTypeResponse) => ({
                  value: line.linTypId.toString(),
                  text: line.linTypName,
                }))
              ) || []),
            ]}
          />
        </Grid2>
        <Grid2 size={{ md: 12, sm: 12, xs: 12 }}>
          <Textarea<CreateFormWorkInstructionSchema>
            id="id-description"
            control={control}
            controlName="description"
            label={DataLabelsEnum.Description}
            minRows={2}
            characterCount={{ max: 250 }}
            formatData={{ pattern: /^\s+/ }}
            sx={{ '& .MuiInputBase-root': { paddingBottom: '27.5px' } }}
            disabled={!!isLoadingEditData || !!isSaving}
          />
        </Grid2>
      </Grid2>
    </Card>
  );
}
