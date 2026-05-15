import { yupResolver } from '@hookform/resolvers/yup';
import { AxiosError } from 'axios';
import { FormProvider, useForm } from 'react-hook-form';

import { InstructionData } from '@/features/WorkInstructions/Form/components/InstructionData';
import {
  createFormWorkInstructionSchema,
  CreateFormWorkInstructionSchema,
  DuplicatedWorkInstructions,
} from '@/features/WorkInstructions/Form/constants/form';

import { ErrorResponse } from '@/@types/error';
import { AlertEditEnum, ButtonsEnum } from '@/enums';
import { WorkInstructionHeader } from '@/features/WorkInstructions/Edit/components/Header';
import { ControlButtons } from '@/features/WorkInstructions/Form/components/ControlButtons';
import { InstructionsList } from '@/features/WorkInstructions/Form/components/InstructionsList';
import {
  DataValidationsEnum,
  WorkstationAlertExitEnum,
  WorkstationNotificationEnum,
} from '@/features/WorkInstructions/Form/enums';
import { getWorkInstruction } from '@/features/WorkInstructions/services/get-work-instruction';
import { putWorkInstruction } from '@/features/WorkInstructions/services/put-work-instruction';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { queryClient } from '@/lib/react-query';
import { alert } from '@/store/alert';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useOutletContext, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { InstructionHc } from '../../Form/components/InstructionHc';
import { Container } from './styles';
import { GetSecondaryProducts } from '@/services/Workinstructions/get-secondary-products';
import { Card } from '@/components/UI/Card';
import { SecondaryProduct } from '@/components/Table/SecondaryProduct';
import { AutoScrollButton } from '@/components/UI/AutoScrollButton';

type ContextType = {
  scrollRef: React.RefObject<HTMLElement>;
};

export function EditWorkInstruction() {
  const { t } = useTranslation();
  const navigate = useSafeNavigate();
  const location = useLocation();
  const { cronId: paramCronId } = useParams<{ cronId: string }>();
  const { scrollRef } = useOutletContext<ContextType>();

  // cronId pode vir do state ou da URL
  const splitUrl = paramCronId?.split('=')[1]
  const cronIdParam = location?.state?.id ?? (splitUrl ? Number(splitUrl) : null);
  
  const [duplicateName, setDuplicateName] = useState<DuplicatedWorkInstructions[]>([]);

  const { data: workInstruction, isLoading: isLoadingWorkInstruction } = useQuery({
    queryKey: ['Work-Instruction-One', cronIdParam],
    queryFn: () => getWorkInstruction({ id: cronIdParam }),
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    enabled: !!cronIdParam,
  });

  const { data: viewSecondaryProducts } = useQuery({
    queryKey: ['View-Secondary-Products-List', workInstruction?.worInsId],
    queryFn: () => GetSecondaryProducts({ page: 1, limit: 10000, id: workInstruction?.worInsId }),
    enabled: !!workInstruction,
  });

  const schema = useMemo(
    () => createFormWorkInstructionSchema(duplicateName, workInstruction?.worInsReviewNumber),
    [duplicateName, workInstruction?.worInsReviewNumber]
  );
  // const { isLoading: isLoadingProduct } = useQuery({
  //   queryKey: ['Product-One', ''],
  //   queryFn: () =>
  //     GetProducts({ product: workInstruction!.worInsProduct.proCode, page: 0, limit: 1 }),
  //   enabled: !isLoadingWorkInstruction && !!workInstruction,
  //   refetchOnMount: false,
  //   refetchOnWindowFocus: false,
  // });


  const methods = useForm<CreateFormWorkInstructionSchema>({
    resolver: yupResolver(schema),
    values: {
      product:
        isLoadingWorkInstruction || !workInstruction
          ? ''
          : workInstruction.worInsProduct.proId.toString(),
      bu:
        isLoadingWorkInstruction || !workInstruction
          ? ''
          : workInstruction.worInsProduct.businessUnit.busId.toString(),
      secondaryProduct:
        isLoadingWorkInstruction || !workInstruction || !viewSecondaryProducts
          ? []
          : viewSecondaryProducts.data.worInsSecondaryProducts.map((prod) => prod.proId),
      documentNumber:
        isLoadingWorkInstruction || !workInstruction ? '' : workInstruction?.worInsDocNumber,
      reviewNumber:
        isLoadingWorkInstruction || !workInstruction
          ? ''
          : workInstruction.worInsReviewNumber.toString(),
      lineType:
        isLoadingWorkInstruction || !workInstruction
          ? ''
          : workInstruction.worInsLineTypeId.toString(),
      description:
        isLoadingWorkInstruction || !workInstruction ? '' : workInstruction.worInsDescription,
      monitor:
        isLoadingWorkInstruction || !workInstruction ? '' : workInstruction.worHcMonitor.toString(),
      support:
        isLoadingWorkInstruction || !workInstruction ? '' : workInstruction.worHcSupport.toString(),
      lineSupply:
        isLoadingWorkInstruction || !workInstruction
          ? ''
          : workInstruction.worHcLineSupply.toString(),
      areakit:
        isLoadingWorkInstruction || !workInstruction ? '' : workInstruction.worHcAreakit.toString(),
      totalLine: '',
      totalHc: '',
      positions:
        isLoadingWorkInstruction || !workInstruction
          ? []
          : workInstruction.worInsWorkstations.map((station) => ({
              activity: station.worActivityId,
              description: station.worDescription,
              efficiency: station.workEfficiency,
              hcYield: station.workYield,
              hcLine: station.worHcLine,
              // hc: station.worHC.toString(),
              frequency: station.worFrequency.toString(),
              isEditing: false,
            })),
    },
  });

  function scrollToElement(elementId: string) {
    const element = document.getElementById(elementId);

    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function handleErrors(errors: any) {
    // Mensagens de erro anteriores
    // if (errors && errors['reviewNumber']) {
    //   const reviewError = errors['reviewNumber'];

    //   if (reviewError?.message === `${t(DataValidationsEnum.Revision)}`) {
    //     toast.error(t(DataValidationsEnum.Revision));
    //   } else {
    //     toast.error(t(WorkstationNotificationEnum.RequiredFields));
    //   }
    // }
    if (errors && errors['reviewNumber']) {
      const reviewError = errors['reviewNumber'];

      switch (reviewError?.message) {
        case DataValidationsEnum.Revision:
          toast.error(t(DataValidationsEnum.Revision));
          break;
        case DataValidationsEnum.Duplicated:
          toast.error(t(WorkstationNotificationEnum.ReviewDuplicated));
          break;
        case DataValidationsEnum.MinRevision:
          toast.error(t(DataValidationsEnum.MinRevision));
          break;
        default:
          toast.error(t(WorkstationNotificationEnum.RequiredFields));
      }

      return scrollToElement('input-review-number');
    }
    if (errors && errors['product']) {
      return scrollToElement('select-product');
    }
    if (errors && errors['documentNumber']) {
      return scrollToElement('input-document-number');
    }
    if (errors && errors['reviewNumber']) {
      return scrollToElement('input-review-number');
    }
    if (errors && errors['lineType']) {
      return scrollToElement('select-line-type');
    }
    if (errors && errors['description']) {
      return scrollToElement('id-description');
    }
    if (errors && errors['positions']) {
      const positionError = errors['positions'].findIndex((d: any) => !!d);
      return scrollToElement(`wi-position${positionError}`);
    }
  }

  function handleInvalidateQueries() {
    queryClient.invalidateQueries({ queryKey: ['Work-Instruction-One'] });
    queryClient.invalidateQueries({ queryKey: ['Product-One'] });
    queryClient.invalidateQueries({ queryKey: ['Work-Instruction-List'] });
  }

  function handleEditedSuccess() {
    handleInvalidateQueries();
    toast.success(t(WorkstationNotificationEnum.SuccessEdit));
    navigate('/work-instruction');
  }

  const { mutateAsync: putWorkInstructionFn, isPending: isUpdating } = useMutation({
    mutationFn: putWorkInstruction,
    onSuccess: () => {
      handleEditedSuccess();
      queryClient.removeQueries({ queryKey: ['Products-List'] });
    },
    onError(error: AxiosError<ErrorResponse>) {
      console.log('error2', error.response?.data);
      // if (error.response?.data && error.response?.data?.details.includes('already exists')) {
      //   setDuplicateName((value) => {
      //     const formValues = methods.getValues();
      //     const duplicatedWorkInstruction: DuplicatedWorkInstructions = {
      //       product: formValues.product,
      //       documentNumber: formValues.documentNumber,
      //       duplicatedReview: formValues.reviewNumber,
      //     };
      //     if (
      //       !value.some(
      //         (item) =>
      //           item.product == duplicatedWorkInstruction.product &&
      //           item.documentNumber == duplicatedWorkInstruction.documentNumber &&
      //           item.duplicatedReview == duplicatedWorkInstruction.duplicatedReview
      //       )
      //     )
      //       return [...value, duplicatedWorkInstruction];
      //     return value;
      //   });

      //   methods.setError('reviewNumber', {
      //     type: 'manual',
      //     message: 'DataValidationsEnum.Duplicated',
      //   });
      // }
    },
  });

  function handleUpdateWorkInstructions(data: CreateFormWorkInstructionSchema) {
    putWorkInstructionFn({
      id: workInstruction!.worInsId,
      worInsProductId: Number(data.product),
      worInsDocNumber: data.documentNumber.trim(),
      worInsReviewNumber: Number(data.reviewNumber),
      worInsDescription: data.description.trim(),
      // workInstruction: {
      //   worInsProductId: Number(data.product),
      //   worInsDocNumber: data.documentNumber.trim(),
      //   worInsReviewNumber: Number(data.reviewNumber),
      //   worInsLineTypeId: Number(data.lineType),
      //   worInsDescription: data.description.trim(),
      //   worHcMonitor: Number(data.monitor),
      //   worHcSupport: Number(data.support),
      //   worHcLineSupply: Number(data.lineSupply),
      //   worHcAreakit: Number(data.areakit),
      //   worInsWorkstations: data.positions.map((pos, index) => ({
      //     worPosition: index + 1,
      //     worActivityId: pos.activity.trim(),
      //     worDescription: pos.description.trim(),
      //     workEfficiency: Number(pos.efficiency),
      //     workYield: Number(pos.hcYield),
      //     worHcLine: Number(pos.hcLine),
      //     worFrequency: Number(pos.frequency),
      //     // worHC: Number(pos.hc),
      //   })),
      // },
    });
  }

  function handleSave(data: CreateFormWorkInstructionSchema) {
    alert.confirm(
      AlertEditEnum.Title,
      t(AlertEditEnum.Description),
      () => handleUpdateWorkInstructions(data),
      () => {},
      { confirmText: t('workInstructions.alerts.confirmEdit') }
    );
  }

  function handleCancel() {
    alert.confirm(
      WorkstationAlertExitEnum.Title,
      t(WorkstationAlertExitEnum.Description),
      () => {
        queryClient.removeQueries({ queryKey: ['Products-List'] });
        navigate('/work-instruction');
      },
      () => {},
      { cancelText: ButtonsEnum.Continue }
    );
  }

  useEffect(() => {
    return () => {
      queryClient.removeQueries({ queryKey: ['Work-Instruction-One'] });
      queryClient.removeQueries({ queryKey: ['Product-One'] });
    };
  }, []);

  function handleAddDuplicatedReviewNumber(data: DuplicatedWorkInstructions) {
    if (methods.formState.submitCount > 0) {
      methods.setError('reviewNumber', {
        type: 'manual',
        message: DataValidationsEnum.Duplicated,
      });
    }
    setDuplicateName((value) => {
      if (
        !value.some(
          (item) =>
            item.product == data.product &&
            item.documentNumber == data.documentNumber &&
            item.duplicatedReview == data.duplicatedReview
        )
      )
        return [...value, data];
      return value;
    });
  }

  return (
    <FormProvider {...methods}>
      <Container style={{ position: 'relative' }}>
        <WorkInstructionHeader
          data={workInstruction}
          isLoading={isLoadingWorkInstruction || !workInstruction}
        />
        <InstructionData
          isEdit
          workInstruction={workInstruction}
          addDuplicatedReviewNumber={handleAddDuplicatedReviewNumber}
          isLoadingEditData={isLoadingWorkInstruction || !workInstruction}
          isSaving={isUpdating}
        />
        {workInstruction?.worInsId &&
          viewSecondaryProducts?.data &&
          viewSecondaryProducts.data.worInsSecondaryProducts.length > 0 && (
            <Card title={t('workInstructions.data.labels.secondaryProduct')}>
              <SecondaryProduct idWorkInstruction={workInstruction.worInsId} />
            </Card>
          )}
        <InstructionHc
          isEdit
          workInstruction={workInstruction}
          isLoadingEditData={isLoadingWorkInstruction || !workInstruction}
          isSaving={isUpdating}
        />
        <InstructionsList
          isLoadingEditData={isLoadingWorkInstruction || !workInstruction}
          isSaving={isUpdating}
          isEdit
        />
        <ControlButtons
          onSave={methods.handleSubmit(handleSave, handleErrors)}
          onCancel={handleCancel}
          isLoading={isUpdating}
        />
        <AutoScrollButton scrollRef={scrollRef} />
      </Container>
    </FormProvider>
  );
}
