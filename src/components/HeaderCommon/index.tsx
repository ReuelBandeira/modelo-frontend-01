import { Skeleton, Stack } from '@mui/material';
import { Tag } from '../UI/Tag';
import dayjs from 'dayjs';
import { useStatus } from '@/hooks/useStatus';
import { useTranslation } from 'react-i18next';
import { GetCronoanalysisContent } from '@/features/Cronoanalysis/types/cronoanalysis';

type Props = {
  data: GetCronoanalysisContent;
};

export function HeaderCommon({ data }: Props) {
  const { STATUS_CRONO } = useStatus();
  const { i18n, t } = useTranslation();


  return (
    <Stack direction="row" spacing={1}>
      {data ? (
        <>
          <Tag $status={data.cronStatus} $mode="collection">
            {STATUS_CRONO[data.cronStatus]}
          </Tag>
          <Tag $mode="default" $size="fit-content">
            {`ID:${data.cronId}  Rev.${data.cronStudyReview}`}
          </Tag>
          <Tag $mode="default" $size="fit-content">
            {`${t('common.header.center')}: ${data.center.cenName}`}
          </Tag>
          <Tag $mode="default" $size="fit-content">
            {`${t('common.header.dateCreate')}: ${dayjs(data.createdAt).format(i18n.language == 'pt-BR' ? 'DD/MM/YYYY' : 'MM/DD/YYYY')}`}
          </Tag>
        </>
      ) : (
        <>
          <Skeleton animation="pulse" width={199} height={32} />
          <Skeleton animation="pulse" width={127} height={32} />
          <Skeleton animation="pulse" width={127} height={32} />
        </>
      )}
    </Stack>
  );
}
