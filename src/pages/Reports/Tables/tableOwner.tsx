import BigNumber from 'bignumber.js';
import { ChangeEvent, useEffect, useMemo, useState } from 'react';

import { SxProps, Tooltip, Typography } from '@mui/material';
import { Theme } from '@mui/system';

import { useQuery } from '@tanstack/react-query';

import { Table, TableProps } from '@components/UI/Table';
import { Tag } from '@components/UI/Tag';

import arrowDownLOB from '@assets/icons/arrowDownLOB.svg';
import arrowUpLOB from '@assets/icons/arrowUpLOB.svg';
import { SquareLOB } from '@assets/icons/squareLOB';

// import { STATUS_CRONO } from '@enums/status';

import { useTranslation } from 'react-i18next';
import { TablesEnum } from '@/features/Cronoanalysis/enums/tables';
import { ModalFormEnum } from '@/features/Requests/enums';
import { GetReportsByOwnerContent } from '@/@types/reports/chronoanalysis-by-owner';
import { FilterSchema } from '@/features/validations/ReportFilter';
import { reportsOwnerParams } from '@/hooks/reportsOwnerParams';
import { GetReportsByOwner } from '@/services/get-reports-by-owner';
import { useSearchParams } from 'react-router-dom';
import dayjs from 'dayjs';
import { useStatus } from '@/hooks/useStatus';

type Props = {
  data: GetReportsByOwnerContent;
  dataFilter: FilterSchema;
};

export function ReportsOwnerTable({ data, dataFilter }: Props) {
  const { t } = useTranslation();
  const { setSearchParams, page, limit } = reportsOwnerParams();
  const [requests, setCollections] = useState<GetReportsByOwnerContent>(data);
  const [searchParamsLocal, _] = useSearchParams();
  const { STATUS_CRONO } = useStatus();

  const { data: result, isLoading } = useQuery({
    queryKey: ['crono-responsible', dataFilter, page, limit],
    queryFn: () =>
      GetReportsByOwner({
        page: page,
        limit: limit,
        CronOwnerId: Number(dataFilter.responsible),
        CronStatus: Number(dataFilter.status),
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
    if (value === 0) return <SquareLOB $type="gray" />;
    if (new BigNumber(value).isGreaterThanOrEqualTo(85)) return <img src={arrowUpLOB} />;
    if (new BigNumber(value).isGreaterThanOrEqualTo(75)) return <SquareLOB $type="yellow" />;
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
            {t(TablesEnum.Product)}
          </span>
        ),
        props: {
          align: 'left',
          sx: {
            width: '15.1875rem',
            maxWidth: '15.1875rem',
            minWidth: '13.1875rem',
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
            {t(TablesEnum.WorkInstruction)}
          </span>
        ),
        props: {
          align: 'left',
          sx: {
            width: '15.1875rem',
            maxWidth: '15.1875rem',
            minWidth: '13.1875rem',
            position: 'relative',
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
            {t(TablesEnum.ITReview)}
          </span>
        ),
        props: {
          align: 'left',
          sx: {
            width: '10rem',
            maxWidth: '10rem',
            minWidth: '10rem',
            position: 'relative',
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
            {t(TablesEnum.StudyReview)}
          </span>
        ),
        props: {
          align: 'left',
          sx: {
            width: '14.1875rem',
            maxWidth: '14.1875rem',
            position: 'relative',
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
            {t(TablesEnum.Deadline)}
          </span>
        ),
        props: {
          align: 'left',
          sx: {
            width: '14.1875rem',
            maxWidth: '14.1875rem',
            position: 'relative',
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
            {t(ModalFormEnum.LabelResponsible)}
          </span>
        ),
        props: {
          align: 'left',
          sx: {
            width: '14.1875rem',
            maxWidth: '14.1875rem',
            position: 'relative',
            fontSize: '0.875rem !important',
          },
        },
      },
      {
        children: 'Status',
        props: { sx: { width: '8rem', minWidth: '8rem', fontSize: '0.875rem !important' } },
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
          children: (
            <Tooltip title={request.cronProduct} arrow>
              <Typography
                noWrap
                sx={{
                  display: 'block',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  maxWidth: '10rem',
                  fontSize: '0.875rem !important',
                }}
              >
                {request.cronProduct}
              </Typography>
            </Tooltip>
          ),
          props: { align: 'left', sx: { maxWidth: '8rem', overflow: 'hidden' } },
        },
        {
          children: request.workInstructionNumber,
          props: { align: 'right', sx: { fontSize: '0.875rem !important' } },
        },
        {
          children: request.cronRevisionVersion,
          props: { align: 'right', sx: { fontSize: '0.875rem !important' } },
        },
        {
          children: request.cronStudyReview,
          props: { align: 'right', sx: { fontSize: '0.875rem !important' } },
        },
        {
          children: dayjs(request.cronDeadLine).format('DD/MM/YYYY'),
          props: { align: 'right', sx: { fontSize: '0.875rem !important' } },
        },
        {
          children: request.ownerName,
          props: { align: 'left', sx: { fontSize: '0.875rem !important' } },
        },
        {
          children: (
            <Tag $status={request.cronStatus} $mode="collection">
              {STATUS_CRONO[request.cronStatus]}
            </Tag>
          ),
          props: { sx: { paddingInline: 0, fontSize: '0.875rem !important' } },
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
          requests && !isLoading
            ? {
                rowsPerPageOptions: [10, 15, 20, 25],
                onRowsPerPageChange: handlePerPage,
                count: requests.count,
                rowsPerPage: requests.limit,
                page: requests.page,
                onPageChange: (_, page) => handlePaginate(page),
              }
            : undefined
        }
      />
    </>
  );
}
