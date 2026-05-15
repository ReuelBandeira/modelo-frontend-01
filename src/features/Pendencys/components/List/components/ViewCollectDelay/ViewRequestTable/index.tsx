import { Table, TableProps } from '@/components/UI/Table';
import { GetFilial } from '@/features/Filials/services/get-filial';
import { GetProduct } from '@/features/Products/services/get-product';
import { GetRequestContent } from '@/features/Requests/types/requests';
import { GetResponsible } from '@/features/Responsibles/services/get-responsible';
import { Theme } from '@emotion/react';
import { SxProps } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import { useMemo } from 'react';
import { Card } from '@/components/UI/Card';
import { useTranslation } from 'react-i18next';

type Props = {
  cronoReq: GetRequestContent | undefined;
  isLoading: boolean;
};

export function ViewRequestTable({ cronoReq, isLoading }: Props) {
  const { t } = useTranslation();
  const { data: resultFilial } = useQuery({
    queryKey: ['Filial-One'],
    queryFn: () => GetFilial({ id: cronoReq?.cronCenterId || 0 }),
    enabled: !!cronoReq,
  });

  const { data: resultProduct } = useQuery({
    queryKey: ['Product-One'],
    queryFn: () => GetProduct({ id: cronoReq?.cronProductId || 0 }),
    enabled: !!cronoReq,
  });

  const { data: resultResponsible } = useQuery({
    queryKey: ['Responsible-One'],
    queryFn: () => GetResponsible({ id: cronoReq?.cronUserId || 0 }),
    enabled: !!cronoReq,
  });

  const headersCron = useMemo(() => {
    const list: TableProps['headers'] = [
      {
        children: t('requests.form.labelBranch'),
        props: { align: 'left', sx: { width: '8.8125rem', maxWidth: '8.8125rem' } },
      },
      {
        children: t('requests.form.labelProduct'),
        props: { align: 'left', sx: { width: '24.625rem', maxWidth: '24.625rem' } },
      },
      {
        children: t('requests.form.labelWorkInstruction'),
        props: { align: 'right', sx: { width: '14.1875rem', maxWidth: '14.1875rem' } },
      },
      {
        children: t('requests.form.labelITReview'),
        props: { align: 'center', sx: { width: '15.6875rem', maxWidth: '15.6875rem' } },
      },
      {
        children: t('requests.form.labelResponsible'),
        props: { align: 'left', sx: { width: '31.25rem', maxWidth: '31.25rem' } },
      },
      {
        children: t('requests.form.labelDeadline'),
        props: { align: 'left', sx: { width: '9.4375rem', maxWidth: 'auto' } },
      },
    ];
    return list;
  }, []);

  const sxDefault: SxProps<Theme> = {
    borderWidth: 0,
    backgroundColor: '#E7E7E7',
    fontSize: '.875rem !important',
    color: '#4F4F4F',
    height: '3.25rem',
  };
  const tableCron = useMemo(() => {
    const list: TableProps['data'] = [
      [
        {
          children: resultFilial?.cenName,
          props: {
            align: 'left',
            sx: { ...sxDefault, borderRight: '2px solid #E7E7E7' },
          },
        },
        {
          children: resultProduct?.proCode + ' - ' + resultProduct?.proName,
          props: { align: 'left', sx: { ...sxDefault } },
        },
        {
          children: cronoReq?.worInsDocNumber,
          props: { align: 'right', sx: { ...sxDefault } },
        },
        {
          children: cronoReq?.cronRevisionVersion.toString().padStart(2, '0'),
          props: { align: 'right', sx: { ...sxDefault } },
        },
        {
          children: resultResponsible?.keyUseName,
          props: { align: 'left', sx: { ...sxDefault } },
        },
        {
          children: dayjs(cronoReq?.cronDeadLine).format('DD/MM/YYYY'),
          props: { align: 'right', sx: { ...sxDefault } },
        },
      ],
    ];
    return list;
  }, [cronoReq, resultFilial, resultProduct, resultResponsible]);

  return (
    <Card title='Dados da solicitação'>
      <Table headers={headersCron} data={tableCron} isLoading={isLoading} />
    </Card>
  );
}
