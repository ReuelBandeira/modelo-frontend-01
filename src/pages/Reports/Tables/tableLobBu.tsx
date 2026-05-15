import BigNumber from 'bignumber.js';
import { ChangeEvent, useEffect, useMemo, useState } from 'react';

import { SxProps, Tooltip } from '@mui/material';
import { Theme } from '@mui/system';

import { useQuery } from '@tanstack/react-query';

import { Table, TableProps } from '@components/UI/Table';

import arrowDownLOB from '@assets/icons/arrowDownLOB.svg';
import arrowUpLOB from '@assets/icons/arrowUpLOB.svg';
import { SquareLOB } from '@assets/icons/squareLOB';

import { useTranslation } from 'react-i18next';
import { cardWorkstationEnum } from '@/features/DataCollection/enums/cards';
import { GetReportsByLobBuContent } from '@/@types/reports/chronoanalysis-by-lob-and-bu';
import { FilterSchema } from '@/features/validations/ReportFilter';
import { reportsOwnerParams } from '@/hooks/reportsOwnerParams';
import { GetReportsByLobBu } from '@/services/get-reports-by-lob-and-bu';
import { useSearchParams } from 'react-router-dom';

type Props = {
  data: GetReportsByLobBuContent;
  dataFilter: FilterSchema;
};

export function ReportsLobBuTable({ data, dataFilter }: Props) {
  const { t } = useTranslation();
  const { setSearchParams, page, limit } = reportsOwnerParams();
  const [requests, setCollections] = useState<GetReportsByLobBuContent>();
  const [searchParamsLocal, _] = useSearchParams();

  const { data: result, isLoading } = useQuery({
    queryKey: ['condition-lob-bu', dataFilter, page, limit],
    queryFn: () =>
      GetReportsByLobBu({
        page: 1,
        limit: 10,
        BusId: Number(dataFilter.buCondition),
        CenId: Number(dataFilter.center),
        DateStart: dataFilter.startDate,
        DateEnd: dataFilter.endDate,
      }),
    enabled: !!searchParamsLocal.get('limit') || !!searchParamsLocal.get('page'),
    initialData: data,
  });

  useEffect(() => {
    setCollections(result ?? data);
  }, [result]);

  function handlePaginate(pageIndex: number) {
    setSearchParams((prev) => {
      prev.set('page', (pageIndex + 1).toString());

      return prev;
    });
  }

  function handlePerPage(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setSearchParams((prev) => {
      prev.set('limit', event.target.value.toString());
      prev.set('page', '1');

      return prev;
    });
  }

  function IconLOB(value: number) {
    console.log(value);
    if (value === 0) return <SquareLOB $type="gray" />;
    if (new BigNumber(value).isGreaterThanOrEqualTo(85)) {
      console.log('verde', value);
      return <img src={arrowUpLOB} />;
    }
    if (new BigNumber(value).isGreaterThanOrEqualTo(75)) {
      console.log('amarelo', value);
      return <SquareLOB $type="yellow" />;
    }
    console.log('vermelho', value);
    return <img src={arrowDownLOB} />;
  }

  const headers = useMemo(() => {
    const list: TableProps['headers'] = [
      {
        children: 'LOB',
        props: {
          sx: {
            width: '1.5rem',
            maxWidth: '1.5rem',
            minWidth: '1.5rem',
            fontSize: '0.875rem !important',
          },
        },
      },
      {
        children: (
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {t(cardWorkstationEnum.Average)} LOB
          </span>
        ),
        props: {
          align: 'left',
          sx: {
            width: '8rem',
            maxWidth: '8rem',
            minWidth: '5rem',
            position: 'relative',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            fontSize: '0.875rem !important',
          },
        },
      },
      {
        children: (
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
            }}
          >
            BU
          </span>
        ),
        props: {
          align: 'left',
          sx: {
            width: '25rem',
            maxWidth: '25rem',
            minWidth: '20rem',
            position: 'relative',
            fontSize: '0.875rem !important',
          },
        },
      },
    ];
    return list;
  }, [t, requests]);

  const tableData = useMemo((): TableProps['data'] => {
    if (!requests) return [[]];

    return requests.data.map((request): TableProps['data'][number] => {
      const lobValue = Math.ceil(request.cronLob * 100);

      let tooltipText = 'N/A';
      if (lobValue === 0) {
        tooltipText = 'N/A';
      } else if (lobValue >= 85) {
        tooltipText = t('common.subtitles.labels.up') + ' 85%';
      } else if (lobValue >= 75) {
        tooltipText = t('common.subtitles.labels.down') + ' 85%';
      } else {
        tooltipText = t('common.subtitles.labels.down') + ' 75%';
      }
      return [
        {
          children: (
            <Tooltip title={tooltipText} arrow>
              <span>{IconLOB(lobValue)}</span>
            </Tooltip>
          ),
          props: {
            sx: {
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              fontSize: '0.875rem !important',
            },
          },
        },
        {
          children: (request.cronLob * 100).toFixed(0) + '%',
          props: { align: 'right', sx: { fontSize: '0.875rem !important' } },
        },
        {
          children: request.busName,
          props: { align: 'left', sx: { fontSize: '0.875rem !important' } },
        },
      ];
    });
  }, [requests]);

  const skeleton = useMemo(() => {
    const sxDefault: SxProps<Theme> = { height: '3.083125rem' };
    const list: TableProps['skeleton'] = {
      rows: 10,
      columns: [
        {
          skeletonProps: { width: '100%', height: '1.5rem' },
          cellProps: { sx: { ...sxDefault } },
        },
        {
          skeletonProps: { width: '100%', height: '1.5rem' },
          cellProps: { sx: { ...sxDefault } },
        },
        {
          skeletonProps: { width: '100%', height: '1.5rem' },
          cellProps: { sx: { ...sxDefault } },
        },
      ],
    };
    return list;
  }, []);

  return (
    <>
      <Table
        headers={headers}
        data={tableData}
        skeleton={skeleton}
        isLoading={isLoading}
        pagination={
          result && !isLoading
            ? {
                rowsPerPageOptions: [10, 15, 20, 25],
                onRowsPerPageChange: handlePerPage,
                count: result.count,
                rowsPerPage: result.limit,
                page: result.page,
                onPageChange: (_, page) => handlePaginate(page),
              }
            : undefined
        }
      />
    </>
  );
}
