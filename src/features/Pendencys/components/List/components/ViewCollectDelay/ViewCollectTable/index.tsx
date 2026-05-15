import { Table, TableProps } from '@/components/UI/Table';
import { GetRequestContent } from '@/features/Requests/types/requests';
import { Theme } from '@emotion/react';
import { SxProps } from '@mui/material';
import { useMemo } from 'react';
import { Card } from '@/components/UI/Card';
import { useQuery } from '@tanstack/react-query';
import { GetTurn } from '@/features/Turns/services/get-turn';

type Props = {
  cronoColl: GetRequestContent | undefined;
  isLoading: boolean;
};

export function ViewCollectTable({ cronoColl, isLoading }: Props) {
  const { data: resultTurn } = useQuery({
    queryKey: ['Turn-One'],
    queryFn: () => GetTurn({ id: cronoColl?.cronTurnId || 0 }),
    enabled: !!cronoColl,
  });

  const headersCron = useMemo(() => {
    const list: TableProps['headers'] = [
      {
        children: 'Estudo realizado durante',
        props: { align: 'left', sx: { width: '8.8125rem', maxWidth: '8.8125rem' } },
      },
      {
        children: 'Turno',
        props: { align: 'right', sx: { width: '24.625rem', maxWidth: '24.625rem' } },
      },
      {
        children: 'Revisão do estudo',
        props: { align: 'right', sx: { width: '14.1875rem', maxWidth: '14.1875rem' } },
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
          children: cronoColl?.cronStudyConducted,
          props: {
            align: 'left',
            sx: { ...sxDefault },
          },
        },
        {
          children: resultTurn?.shiId === 1 ? '' : resultTurn?.shiName,
          props: { align: 'right', sx: { ...sxDefault } },
        },
        {
          children: cronoColl?.cronStudyReview,
          props: { align: 'right', sx: { ...sxDefault } },
        },
      ],
    ];
    return list;
  }, [cronoColl, resultTurn]);

  return (
    <Card title="Dados da coleta">
      <Table headers={headersCron} data={tableCron} isLoading={isLoading} />
    </Card>
  );
}
