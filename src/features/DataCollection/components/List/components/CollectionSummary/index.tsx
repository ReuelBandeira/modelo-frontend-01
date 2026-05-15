import { SummaryCard } from '@/components/SummaryCard';
import { Card, ContentTitle, ContentValue } from '@/components/SummaryCard/styles';
import { Modal } from '@/components/UI';
import { getSummary } from '@/features/DataCollection/services/get-summary';
import { postCreateSummary } from '@/features/DataCollection/services/post-create-summary';
import { Grid2, Skeleton } from '@mui/material';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { SummaryModalEnum } from '@/features/DataCollection/enums/modal';
import { useTranslation } from 'react-i18next';
import { ModalSchema } from '../Form/ControlButtons';

export interface CollectionSummaryProps {
  cronId: number;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

export function CollectionSummary({ cronId, isOpen, onClose, onSubmit }: CollectionSummaryProps) {
  const { t } = useTranslation();
  const [enableQuery, setEnableQuery] = useState(false);
  const { setValue } = useFormContext<ModalSchema>();

  const hasCalledCreateSummary = useRef(false);

  const { mutateAsync: postCreateSummaryFn } = useMutation({
    mutationFn: postCreateSummary,
    onSuccess: () => {
      setEnableQuery(true);
    },
  });

  const { data: summResult } = useQuery({
    queryKey: ['Summary-One'],
    queryFn: () => getSummary({ id: cronId }),
    enabled: enableQuery,
  });

  useEffect(() => {
    if (!hasCalledCreateSummary.current && cronId) {
      hasCalledCreateSummary.current = true;
      postCreateSummaryFn({ id: cronId });
    }
    console.log(enableQuery);
  }, [cronId, postCreateSummaryFn]);

  useEffect(() => {
    if (summResult?.dataLob) {
      setValue('cronLob', summResult.dataLob, { shouldValidate: true });
    }
  }, [summResult?.dataLob, setValue]);

  function SummarySkeleton() {
    return (
      <Grid2 data-testid="loading-skeleton" container spacing={2} sx={{ marginBottom: '2rem' }}>
        <Grid2>
          {[...Array(4)].map((_, index) => (
            <Card $mode="modal" $type="small" key={index}>
              <ContentTitle $mode="modal" $type="small">
                <Skeleton animation="wave" width={'5rem'} height={'1.5rem'} />
              </ContentTitle>
              <ContentValue $mode="modal" $type="small">
                <Skeleton animation="wave" width={'5.5rem'} height={'2.375rem'} />
              </ContentValue>
            </Card>
          ))}
        </Grid2>

        {[...Array(2)].map((_, index) => (
          <Grid2 key={index}>
            <Card $mode="modal" $type="large">
              <ContentTitle $mode="modal" $type="large">
                <Skeleton animation="wave" width={'8rem'} height={'2rem'} />
              </ContentTitle>
              <ContentValue $mode="modal" $type="large">
                <Skeleton animation="wave" width={'11rem'} height={'6rem'} />
              </ContentValue>
            </Card>
          </Grid2>
        ))}
      </Grid2>
    );
  }

  return (
    <>
      {summResult ? (
        <Modal
          mode="default"
          isOpen={isOpen}
          title={t(SummaryModalEnum.Title)}
          onClose={onClose}
          hasFooter={{ disableSubmit: false, save: `${t(SummaryModalEnum.Submit)}`, onSubmit }}
          maxWidth="62.9375rem"
        >
          <SummaryCard
            support={summResult.dataWorkSupport}
            monitor={summResult.dataWorkMonitor}
            lineFiller={summResult.dataWorkHcLineSupply}
            areaKit={summResult.dataWorkAreaKit}
            totalLineHc={summResult.dataWorkLineHC}
            uph={summResult.dataUph}
            amountHc={summResult.dataAmountlHc}
            bottleneck={summResult.dataBottleneck}
            dataWorkBottleneck={summResult.dataWorkBottleneck}
            lob={summResult.dataLob}
            stdTime={summResult.dataStandardTime}
            upph={summResult.dataUpph}
            dataTotalTime={summResult.dataTotalTime}
            dataAmountWorkstations={summResult.dataAmountWorkstations}
            mode="modal"
          />
        </Modal>
      ) : (
        <SummarySkeleton />
      )}
    </>
  );
}
