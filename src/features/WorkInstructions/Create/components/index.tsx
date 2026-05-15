import { yupResolver } from '@hookform/resolvers/yup';
import { AxiosError } from 'axios';
import { FormProvider, useForm, useWatch } from 'react-hook-form';

import { InstructionData } from '@/features/WorkInstructions/Form/components/InstructionData';
import {
  createFormWorkInstructionSchema,
  CreateFormWorkInstructionSchema,
  DuplicatedWorkInstructions,
} from '@/features/WorkInstructions/Form/constants/form';

import { ErrorResponse } from '@/@types/error';
import { ButtonsEnum } from '@/enums/button';
import { WorkInstructionHeader } from '@/features/WorkInstructions/Create/components/Header';
import { ControlButtons } from '@/features/WorkInstructions/Form/components/ControlButtons';
import { InstructionsList } from '@/features/WorkInstructions/Form/components/InstructionsList';
import {
  DataValidationsEnum,
  WorkstationAlertExitEnum,
  WorkstationAlertReviewEnum,
  WorkstationNotificationEnum,
} from '@/features/WorkInstructions/Form/enums';
import { postWorkInstruction } from '@/features/WorkInstructions/services/post-work-instruction';
import { queryClient } from '@/lib/react-query';
import { alert } from '@/store/alert';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { Container } from './styles';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { InstructionHc } from '../../Form/components/InstructionHc';
import { useLocation, useOutletContext, useParams } from 'react-router-dom';
import { getWorkInstruction } from '../../services';
import { GetSecondaryProducts } from '@/services/Workinstructions/get-secondary-products';
import { AutoScrollButton } from '@/components/UI/AutoScrollButton';

type ContextType = {
  scrollRef: React.RefObject<HTMLElement>;
};

export function CreateWorkInstruction() {
  const { t } = useTranslation();
  const navigate = useSafeNavigate();
  const location = useLocation();
  const { cronId: paramCronId } = useParams<{ cronId: string }>();
  const { scrollRef } = useOutletContext<ContextType>();
  const [duplicateName, setDuplicateName] = useState<DuplicatedWorkInstructions[]>([]);
  const { duplicate: paramDuplicate } = useParams<{ duplicate: string }>();

  const splitUrlDuplicate = paramDuplicate?.split('=')[1]
  const isDuplicate = location?.state?.isDuplicate ?? (splitUrlDuplicate ? Boolean(splitUrlDuplicate) : null);
  
  // cronId pode vir do state ou da URL
  const splitUrl = paramCronId?.split('=')[1]
  const cronIdParam = location?.state?.id ?? (splitUrl ? Number(splitUrl) : null);

  const schema = useMemo(() => createFormWorkInstructionSchema(duplicateName), [duplicateName]);

  const methods = useForm<CreateFormWorkInstructionSchema>({
    resolver: yupResolver(schema),
    defaultValues: {
      bu: '',
      product: '',
      secondaryProduct: [],
      documentNumber: '',
      reviewNumber: '',
      lineType: '',
      description: '',
      monitor: '',
      support: '',
      lineSupply: '',
      areakit: '',
      totalLine: '',
      totalHc: '',
      positions: [],
    },
  });

  const {
    reset,
    control,
    formState: { submitCount },
  } = methods;

  const positionsField = useWatch({ control, name: 'positions' });

  const { data: workInstruction, isLoading: isLoadingWorkInstruction } = useQuery({
    queryKey: ['Work-Instruction-One', cronIdParam],
    queryFn: () => getWorkInstruction({ id: cronIdParam }),
    enabled: !!cronIdParam,
  });

  const { data: viewSecondaryProducts, isLoading: isLoadingViewSecondaryProducts } = useQuery({
    queryKey: ['View-Secondary-Products-List', workInstruction?.worInsId],
    queryFn: () =>
      GetSecondaryProducts({ page: 1, limit: 10000, id: workInstruction?.worInsId }),
    enabled: !!workInstruction,
  });

  useEffect(() => {
    if (
      isDuplicate &&
      cronIdParam &&
      workInstruction &&
      !isLoadingWorkInstruction &&
      !isLoadingViewSecondaryProducts
    ) {
      reset({
        // product: workInstruction.worInsProduct.proId.toString(),
        // bu: workInstruction.worInsProduct.businessUnit.busId.toString(),
        // secondaryProduct:
        //   viewSecondaryProducts?.data.worInsSecondaryProducts.map((prod) => prod.proId) || [],
        // documentNumber: workInstruction.worInsDocNumber,
        // reviewNumber: '',
        // lineType: workInstruction.worInsLineTypeId.toString(),
        // description: '',
        product: '',
        bu: '',
        documentNumber: '',
        reviewNumber: '',
        lineType: '',
        description: '',
        monitor: workInstruction.worHcMonitor.toString(),
        support: workInstruction.worHcSupport.toString(),
        lineSupply: workInstruction.worHcLineSupply.toString(),
        areakit: workInstruction.worHcAreakit.toString(),
        positions: workInstruction.worInsWorkstations.map((station) => ({
          activity: station.worActivityId,
          description: station.worDescription,
          efficiency: station.workEfficiency,
          hcYield: station.workYield,
          hcLine: station.worHcLine,
          frequency: station.worFrequency.toString(),
          isEditing: false,
        })),
      });
    }
  }, [
    isDuplicate,
    cronIdParam,
    workInstruction,
    isLoadingWorkInstruction,
    isLoadingViewSecondaryProducts,
    viewSecondaryProducts,
    reset,
  ]);

  function scrollToElement(elementId: string) {
    const element = document.getElementById(elementId);
    if (element) element.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function handleErrors(errors: any) {
    if (errors?.reviewNumber?.message === DataValidationsEnum.Revision) {
      toast.error(t(DataValidationsEnum.Revision));
    } else if (errors?.reviewNumber?.message === DataValidationsEnum.Duplicated) {
      toast.error(t(WorkstationNotificationEnum.ReviewDuplicated));
    } else {
      toast.error(t(WorkstationNotificationEnum.RequiredFields));
    }

    if (errors?.product) scrollToElement('select-product');
    if (errors?.documentNumber) scrollToElement('input-document-number');
    if (errors?.reviewNumber) scrollToElement('input-review-number');
    if (errors?.lineType) scrollToElement('select-line-type');
    if (errors?.description) scrollToElement('id-description');
    if (errors?.positions) {
      const index = errors.positions.findIndex((d: any) => !!d);
      scrollToElement(`wi-position${index}`);
    }
  }

  const { mutateAsync: postWorkInstructionFn, isPending: isCreating } = useMutation({
    mutationFn: postWorkInstruction,
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: ['Products-List'] });
      toast.success(t(WorkstationNotificationEnum.SuccessCreate));
      navigate('/work-instruction');
    },
    onError(error: AxiosError<ErrorResponse>) {
      console.log('Erro ao criar:', error.response?.data);
    },
  });

  function handleAddDuplicatedReviewNumber(data: DuplicatedWorkInstructions) {
    const duplicatedItem = duplicateName.find(
      (item) =>
        item.product === data.product &&
        item.documentNumber === data.documentNumber &&
        item.duplicatedReview === data.duplicatedReview
    );

    if (methods.formState.submitCount > 0 && duplicatedItem) {
      const shouldShowCustomMessage =
        !duplicatedItem.isWorInsStatus && localStorage.getItem('message') === 'true';
      methods.setError('reviewNumber', {
        type: 'manual',
        message: shouldShowCustomMessage
          ? DataValidationsEnum.Revision
          : DataValidationsEnum.Duplicated,
      });
    }

    setDuplicateName((prev) => {
      const alreadyExists = prev.some(
        (item) =>
          item.product === data.product &&
          item.documentNumber === data.documentNumber &&
          item.duplicatedReview === data.duplicatedReview
      );
      if (!alreadyExists) return [...prev, data];
      return prev;
    });
  }

  function handleCreateWorkInstruction(data: CreateFormWorkInstructionSchema) {
    if (positionsField.length === 0) {
      toast.error(t(WorkstationNotificationEnum.RequiredFields));
      return;
    }

    if (
      localStorage.getItem('status') === 'true' &&
      ['true', 'false'].includes(localStorage.getItem('message') || '')
    ) {
      alert.confirm(
        WorkstationAlertReviewEnum.Title,
        t(WorkstationAlertReviewEnum.Description),
        () => postWorkInstructionFn(transformPayload(data)),
        () => {},
        { cancelText: t(ButtonsEnum.Continue) }
      );
    } else {
      postWorkInstructionFn(transformPayload(data));
    }
  }

  function transformPayload(data: CreateFormWorkInstructionSchema) {
    return {
      worInsProductId: Number(data.product),
      worInsSecProductsIds: data.secondaryProduct || [],
      worInsDocNumber: data.documentNumber.trim(),
      worInsReviewNumber: Number(data.reviewNumber),
      worInsLineTypeId: Number(data.lineType),
      worInsDescription: data.description.trim(),
      worHcMonitor: Number(data.monitor),
      worHcSupport: Number(data.support),
      worHcLineSupply: Number(data.lineSupply),
      worHcAreakit: Number(data.areakit),
      worInsWorkstations: data.positions.map((pos, index) => ({
        worPosition: index + 1,
        worActivityId: pos.activity.trim(),
        worDescription: pos.description.trim(),
        workEfficiency: Number(pos.efficiency),
        workYield: Number(pos.hcYield),
        worHcLine: Number(pos.hcLine),
        worFrequency: Number(pos.frequency),
      })),
    };
  }

  function handleCancel() {
    const values = methods.getValues();
    const hasValue = Object.values(values).some((val) =>
      Array.isArray(val) ? val.length > 0 : !!val
    );

    if (hasValue) {
      alert.confirm(
        WorkstationAlertExitEnum.Title,
        t(WorkstationAlertExitEnum.Description),
        () => navigate('/work-instruction'),
        () => {},
        { cancelText: ButtonsEnum.Continue }
      );
    } else {
      navigate('/work-instruction');
    }

    queryClient.removeQueries({ queryKey: ['Products-List'] });
  }

  return (
    <FormProvider {...methods}>
      <Container style={{ position: 'relative' }}>
        <WorkInstructionHeader />
        <InstructionData
          isDuplicate={isDuplicate}
          workInstruction={workInstruction}
          addDuplicatedReviewNumber={handleAddDuplicatedReviewNumber}
        />
        <InstructionHc />
        <InstructionsList isError={positionsField?.length === 0 && submitCount > 0} />
        <ControlButtons
          onSave={methods.handleSubmit(handleCreateWorkInstruction, handleErrors)}
          onCancel={handleCancel}
          isLoading={isCreating}
        />
        <AutoScrollButton scrollRef={scrollRef} />
      </Container>
    </FormProvider>
  );
}
