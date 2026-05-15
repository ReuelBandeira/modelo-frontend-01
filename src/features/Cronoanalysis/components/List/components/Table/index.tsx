import BigNumber from 'bignumber.js';
import dayjs from 'dayjs';
import { ChangeEvent, useEffect, useMemo, useState } from 'react';

import { Box, SxProps, Tooltip, Typography } from '@mui/material';
import { Theme, useTheme } from '@mui/system';

import { useMutation, useQuery } from '@tanstack/react-query';

import { Table, TableProps } from '@components/UI/Table';
import { Tag } from '@components/UI/Tag';

import { GetCronoanalysis } from '@features/Cronoanalysis/services/get-cronoanalysis';

import arrowDownLOB from '@assets/icons/arrowDownLOB.svg';
import arrowUpLOB from '@assets/icons/arrowUpLOB.svg';
import { NotFoundIcon } from '@assets/icons/notFound.tsx';
import { SquareLOB } from '@assets/icons/squareLOB';

import NorthIcon from '@mui/icons-material/North';
import SouthIcon from '@mui/icons-material/South';

import AddIcon from '@mui/icons-material/Add';

import { EmptyState } from '@components/EmptyState';
import {
  NoCronoanalysisRegisteredEnum,
  NotFoundCronoanalysisEnum,
} from '@features/Cronoanalysis/enums/empty-state';

import { CronoanalysisActions } from '@/features/Cronoanalysis/components/List/components/CronoanalysisActions';
import { EmptyStateContainer } from '@features/Cronoanalysis/components/List/components/Table/styles';

import { TablesEnum } from '@/features/Cronoanalysis/enums/tables';
import { AlertEnum } from '@/features/Requests/enums';
import { descriptionSchema } from '@/features/validations/Request';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { useStatus } from '@/hooks/useStatus';
import { useCronoanalysisParams } from '@features/Cronoanalysis/hooks/useParams';
import { CronoanalysisResponse } from '@features/Cronoanalysis/types/cronoanalysis';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { Button } from '../Header/styles';
import { ModalCancelRequest } from '../ModalCancelCronoanalysis';
import { ModalEditRequest } from '../ModalEditCollectingData';
import { ModalPreviewCollectingData } from '../ModalPreviewCollectingData';
import { useAuthStore } from '@/store/auth';
import { alert } from '@/store/alert';
import { queryClient } from '@/lib/react-query';
import { putObsolete } from '@/features/Cronoanalysis/services/put-cronoanalysis';

type ModalProps = {
  status: boolean;
  mode: 'edit' | 'preview' | null;
  id: number | null;
};

interface CronoanalysisTableProps {
  onCreate: () => void;
  setShouldShowButton: (value: boolean) => void;
}

export function CronoanalysisTable({ onCreate, setShouldShowButton }: CronoanalysisTableProps) {
  const { t, i18n } = useTranslation();
  const { STATUS_CRONO } = useStatus();
  const { hasRole } = useAuthStore();
  const theme = useTheme();
  const [openPreviewCollectingData, setOpenPreviewCollectingData] = useState<ModalProps>({
    status: false,
    mode: null,
    id: null,
  });
  const [openEditRequest, setOpenEditRequest] = useState<ModalProps>({
    status: false,
    mode: null,
    id: null,
  });
  const [openCancelRequest, setOpenCancelRequest] = useState<ModalProps>({
    status: false,
    mode: null,
    id: null,
  });
  // order
  const {
    page,
    limit,
    reqStatus,
    reqCode,
    reqWorInsDocNumber,
    reqCronId,
    reqSortOrder,
    reqOrderBy,
    setSearchParams,
  } = useCronoanalysisParams();

  const navigate = useSafeNavigate();
  const [requests, setCollections] = useState<CronoanalysisResponse[]>();

  // function handleOpenPreviewCollectingData(cronId: number, mode: 'edit' | 'preview') {
  //   setOpenPreviewCollectingData({ status: true, mode, id: cronId });
  // }
  function closePreviewCollectingData() {
    setOpenPreviewCollectingData({ status: false, mode: null, id: null });
  }
  // function handleOpenEditRequest(cronId: number) {
  //   setOpenEditRequest({ status: true, mode: null, id: cronId });
  // }
  function closeEditRequest() {
    setOpenEditRequest({ status: false, mode: null, id: null });
  }
  function handleSuccessEditRequestAlert() {
    setOpenEditRequest({ status: false, mode: null, id: null });
    toast.success(t(AlertEnum.SuccessEdit));
  }
  function handleEditRequestMode() {
    setOpenEditRequest((state) => ({ ...state, mode: 'edit' }));
  }

  function handleRedirectDataCollection(cronId: number) {
    navigate(`/cronoanalysis/data-collection/cronid=${cronId}`, { state: { codRequest: cronId } });
  }
  function handleOpenCancelRequest(id: number) {
    setOpenCancelRequest({ status: true, mode: null, id });
  }
  function closeCancelRequest() {
    setOpenCancelRequest({ status: false, mode: null, id: null });
    methods.reset({ cronDescription: '' });
  }
  function handleRedirectStudyValidation(cronId: number) {
    navigate(`/cronoanalysis/study-validation/cronid=${cronId}/mode=edit`, { state: { cronId: cronId, mode: 'edit' } });
  }
  function handleRedirectViewStudyValidation(cronId: number) {
    navigate(`/cronoanalysis/study-validation/cronid=${cronId}/mode=view`, { state: { cronId: cronId, mode: 'view' } });
  }
  function handleRedirectViewCollectInDelay(cronId: number) {
    navigate(`/cronoanalysis/collect-delay/cronid=${cronId}`, { state: { cronId } });
  }
  function handleRedirectEditRequest(cronId: number) {
    navigate(`/cronoanalysis/edit/cronid=${cronId}`, { state: { cronId } });
  }
  function handleRedirectViewRequest(cronId: number) {
    navigate(`/cronoanalysis/view/cronid=${cronId}`, { state: { cronId } });
  }
  function handleObsolete(id: number) {
    handleOpenAlert(id);
  }
  function handleRedirectAvNav(cronId: number){
    navigate(`/avnav/analysis?cronId=${cronId}`, { state: { cronId: cronId } });
  }

  function handleOpenAlert(id: number) {
    alert.confirm(
      t('common.alerts.obsolete.title'),
      t('common.alerts.obsolete.description'),
      () => handleConfirmSubmit(id),
      handleCloseAlert,
      { cancelText: 'cancelar' }
    );
  }

  function handleCloseAlert() {
    console.log('cancel');
  }

  function handleConfirmSubmit(id: number) {
    mutateObsolete({ id });
  }

  const { mutate: mutateObsolete } = useMutation({
    mutationFn: putObsolete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['Cronoanalysis-List'] });
      toast.success(t('common.alerts.obsolete.sucess'));
    },
    onError: (error) => {
      console.error('Erro ao marcar como obsoleto:', error);
    },
  });

  const methods = useForm({
    mode: 'onChange',
    reValidateMode: 'onChange',
    resolver: yupResolver(descriptionSchema, { abortEarly: false }),
    defaultValues: {
      cronDescription: '',
    },
  });

  function updateStatusSuccessAlert() {
    closeCancelRequest();
    toast.success(t(AlertEnum.SuccessCancel));
  }
  // order
  const { data: result, isLoading } = useQuery({
    queryKey: [
      'Cronoanalysis-List',
      page,
      limit,
      reqCode,
      reqWorInsDocNumber,
      reqStatus,
      reqCronId,
      reqSortOrder,
      reqOrderBy,
    ],
    queryFn: () =>
      GetCronoanalysis({
        page,
        limit,
        CronStatus: reqStatus,
        Code: reqCode,
        WorInsDocNumber: reqWorInsDocNumber,
        CronId: reqCronId,
        SortOrder: reqSortOrder,
        OrderBy: reqOrderBy,
      }),
  });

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

  function handleSortColumns(column: keyof CronoanalysisResponse) {
    setSearchParams((prev) => {
      const currentSort = prev.get('SortOrder') === 'Asc' ? 'Desc' : 'Asc';
      prev.set('SortOrder', currentSort);
      prev.set('OrderBy', column);
      return prev;
    });
  }

  const shouldShowButton =
    requests && requests.length === 0 && !reqCode && !reqStatus && !reqWorInsDocNumber && !reqCronId;

  useEffect(() => {
    setCollections(result?.data as CronoanalysisResponse[]);
    setShouldShowButton(!shouldShowButton);
  }, [result, shouldShowButton, setShouldShowButton]);

  function IconLOB(value: number) {
    if (value === 0) return <SquareLOB $type="gray" />;
    if (new BigNumber(value).isGreaterThanOrEqualTo(85)) return <img src={arrowUpLOB} />;
    if (new BigNumber(value).isGreaterThanOrEqualTo(75)) return <SquareLOB $type="yellow" />;
    return <img src={arrowDownLOB} />;
  }

  const headers = useMemo(() => {
    const list: TableProps['headers'] = [
      // {
      //   children: 'LOB',
      //   props: {
      //     sx: {
      //       width: '3.89%',
      //       maxWidth: '3.89%',
      //       minWidth: '3.89%',
      //       fontSize: '0.875rem !important',
      //     },
      //   },
      // },
      {
        children: (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
            }}
          >
            LOB
            <Box
              sx={{
                ml: '0.62rem',
                cursor: 'pointer',
                '&:hover .sort-icon': {
                  visibility: 'visible',
                  backgroundColor: '#FFFFFF33',
                  borderRadius: 100,
                  width: 20,
                  height: 20,
                },
              }}
              onClick={() => handleSortColumns('CronLob')}
            >
              {reqSortOrder?.toLowerCase() === 'asc' ? (
                <NorthIcon
                  className="sort-icon"
                  sx={{
                    width: 15,
                    visibility: 'hidden',
                    display: 'flex',
                    color: theme.palette.table.arrow,
                  }}
                />
              ) : (
                <SouthIcon
                  className="sort-icon"
                  sx={{
                    width: 15,
                    visibility: 'hidden',
                    display: 'flex',
                    color: theme.palette.table.arrow,
                  }}
                />
              )}
            </Box>
          </Box>
        ),
        props: {
          sx: {
            width: '3.89%',
            maxWidth: '3.89%',
            minWidth: '3.89%',
            fontSize: '0.875rem !important',
          },
        },
      },
      {
        children: 'ID',
        // children: (
        //   <Box
        //     sx={{
        //       display: 'flex',
        //       alignItems: 'center',
        //     }}
        //   >
        //     ID
        //     <Box
        //       sx={{
        //         ml: '0.62rem',
        //         cursor: 'pointer',
        //         '&:hover .sort-icon': {
        //           visibility: 'visible',
        //           backgroundColor: '#FFFFFF33',
        //           borderRadius: 100,
        //           width: 20,
        //           height: 20,
        //         },
        //       }}
        //       onClick={() => handleSortColumns('CronId')}
        //     >
        //       {reqSortOrder?.toLowerCase() === 'asc' ? (
        //         <NorthIcon
        //           className="sort-icon"
        //           sx={{
        //             width: 15,
        //             visibility: 'hidden',
        //             display: 'flex',
        //             color: theme.palette.table.arrow,
        //           }}
        //         />
        //       ) : (
        //         <SouthIcon
        //           className="sort-icon"
        //           sx={{
        //             width: 15,
        //             visibility: 'hidden',
        //             display: 'flex',
        //             color: theme.palette.table.arrow,
        //           }}
        //         />
        //       )}
        //     </Box>
        //   </Box>
        // ),
        props: {
          align: 'left',
          sx: {
            width: '6.46%',
            maxWidth: '6.46%',
            minWidth: '6.46%',
            fontSize: '0.875rem !important',
          },
        },
      },
      {
        children: (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {t(TablesEnum.Product)}

            <Box
              sx={{
                ml: '0.62rem',
                cursor: 'pointer',
                '&:hover .sort-icon': {
                  visibility: 'visible',
                  backgroundColor: '#FFFFFF33',
                  borderRadius: 100,
                  width: 20,
                  height: 20,
                },
              }}
              onClick={() => handleSortColumns('Code')}
            >
              {reqSortOrder?.toLowerCase() === 'asc' ? (
                <NorthIcon
                  className="sort-icon"
                  sx={{
                    width: 15,
                    visibility: 'hidden',
                    display: 'flex',
                    color: theme.palette.table.arrow,
                  }}
                />
              ) : (
                <SouthIcon
                  className="sort-icon"
                  sx={{
                    width: 15,
                    visibility: 'hidden',
                    display: 'flex',
                    color: theme.palette.table.arrow,
                  }}
                />
              )}
            </Box>
          </Box>
        ),
        props: {
          align: 'left',
          sx: {
            width: '26%',
            maxWidth: '26%',
            minWidth: '26%',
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
          <Box
            style={{
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {t(TablesEnum.WorkInstruction)}
            <Box
              sx={{
                marginLeft: '0.62rem',
                cursor: 'pointer',
                '&:hover .sort-icon': {
                  visibility: 'visible',
                  backgroundColor: '#FFFFFF33',
                  borderRadius: 100,
                  width: 20,
                  height: 20,
                },
              }}
              onClick={() => handleSortColumns('WorInsDocNumber')}
            >
              {reqSortOrder?.toLowerCase() === 'asc' ? (
                <NorthIcon
                  className="sort-icon"
                  sx={{
                    width: 15,
                    visibility: 'hidden',
                    display: 'flex',
                    color: theme.palette.table.arrow,
                  }}
                />
              ) : (
                <SouthIcon
                  className="sort-icon"
                  sx={{
                    width: 15,
                    visibility: 'hidden',
                    display: 'flex',
                    color: theme.palette.table.arrow,
                  }}
                />
              )}
            </Box>
          </Box>
        ),
        props: {
          align: 'left',
          sx: {
            width: '13.3%',
            maxWidth: '13.3%',
            minWidth: '13.3%',
            position: 'relative',
            fontSize: '0.875rem !important',
          },
        },
      },
      {
        children: (
          <Box
            style={{
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {t(TablesEnum.ITReview)}
            <Box
              sx={{
                marginLeft: '0.62rem',
                cursor: 'pointer',
                '&:hover .sort-icon': {
                  visibility: 'visible',
                  backgroundColor: '#FFFFFF33',
                  borderRadius: 100,
                  width: 20,
                  height: 20,
                },
              }}
              onClick={() => handleSortColumns('WorkInstructionNumber')}
            >
              {reqSortOrder?.toLowerCase() === 'asc' ? (
                <NorthIcon
                  className="sort-icon"
                  sx={{
                    width: 15,
                    visibility: 'hidden',
                    display: 'flex',
                    color: theme.palette.table.arrow,
                  }}
                />
              ) : (
                <SouthIcon
                  className="sort-icon"
                  sx={{
                    width: 15,
                    visibility: 'hidden',
                    display: 'flex',
                    color: theme.palette.table.arrow,
                  }}
                />
              )}
            </Box>
          </Box>
        ),
        props: {
          align: 'right',
          sx: {
            width: '10.56%',
            maxWidth: '10.56%',
            minWidth: '10.56%',
            position: 'relative',
            fontSize: '0.875rem !important',
          },
        },
      },
      {
        children: (
          <Box
            style={{
              display: 'flex',
              alignItems: 'center',
            }}
          >
            {t(TablesEnum.StudyReview)}
            <Box
              sx={{
                marginLeft: '0.62rem',
                cursor: 'pointer',
                '&:hover .sort-icon': {
                  visibility: 'visible',
                  backgroundColor: '#FFFFFF33',
                  borderRadius: 100,
                  width: 20,
                  height: 20,
                },
              }}
              onClick={() => handleSortColumns('CronstudyReview')}
            >
              {reqSortOrder?.toLowerCase() === 'asc' ? (
                <NorthIcon
                  className="sort-icon"
                  sx={{
                    width: 15,
                    visibility: 'hidden',
                    display: 'flex',
                    color: theme.palette.table.arrow,
                  }}
                />
              ) : (
                <SouthIcon
                  className="sort-icon"
                  sx={{
                    width: 15,
                    visibility: 'hidden',
                    display: 'flex',
                    color: theme.palette.table.arrow,
                  }}
                />
              )}
            </Box>
          </Box>
        ),
        props: {
          align: 'center',
          sx: {
            width: '11.71%',
            maxWidth: '11.71%',
            position: 'relative',
            fontSize: '0.875rem !important',
          },
        },
      },
      {
        children: (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              '&:hover .sort-icon': {
                visibility: 'visible',
                backgroundColor: '#FFFFFF33',
                borderRadius: 100,
                width: 20,
                height: 20,
              },
            }}
          >
            {t(TablesEnum.Deadline)}
            <Box
              style={{ marginLeft: '0.62rem', cursor: 'pointer' }}
              onClick={() => handleSortColumns('CronDeadline')}
            >
              {reqSortOrder?.toLowerCase() === 'asc' ? (
                <NorthIcon
                  className="sort-icon"
                  sx={{
                    width: 15,
                    visibility: 'hidden',
                    display: 'flex',
                    color: theme.palette.table.arrow,
                  }}
                />
              ) : (
                <SouthIcon
                  className="sort-icon"
                  sx={{
                    width: 15,
                    visibility: 'hidden',
                    display: 'flex',
                    color: theme.palette.table.arrow,
                  }}
                />
              )}
            </Box>
          </Box>
        ),
        props: {
          align: 'left',
          sx: {
            width: '9.58%',
            maxWidth: '9.58%',
            minWidth: '9.58%',
            position: 'relative',
            fontSize: '0.875rem !important',
          },
        },
      },
      {
        children: 'Status',
        props: { sx: { width: '13.79%', minWidth: '13.79%', fontSize: '0.875rem !important' } },
      },
      {
        children: `${t(TablesEnum.Actions)}`,
        props: { sx: { width: '4.71%', minWidth: '4.71%', fontSize: '0.875rem !important' } },
      },
    ];
    return list;
  }, [t, theme, requests, i18n.language]);

  const tableData = useMemo((): TableProps['data'] => {
    if (!requests) return [[]];

    return requests.map((request): TableProps['data'][number] => {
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
          children: request.cronId,
          props: { align: 'left', sx: { fontSize: '0.875rem !important' } },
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
                  maxWidth: '15rem',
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
          children: request.workInstructionDoc,
          props: { align: 'right', sx: { fontSize: '0.875rem !important' } },
        },
        {
          children: request.workInstructionNumber,
          props: { align: 'right', sx: { fontSize: '0.875rem !important' } },
        },
        {
          children: request.cronStudyReview,
          props: { align: 'right', sx: { fontSize: '0.875rem !important' } },
        },
        {
          children: dayjs(request.cronDeadLine).format(
            i18n.language == 'pt-BR' ? 'DD/MM/YYYY' : 'MM/DD/YYYY'
          ),
          props: { align: 'right', sx: { fontSize: '0.875rem !important' } },
        },
        {
          children: (
            <Tag $status={request.cronStatus} $mode="collection">
              {STATUS_CRONO[request.cronStatus]}
            </Tag>
          ),
          props: { sx: { paddingInline: 0, fontSize: '0.875rem !important' } },
        },
        {
          children: (
            <>
              <CronoanalysisActions
                status={request.cronStatus}
                cronId={request.cronId}
                cronResponsibleId={request.cronUserId}
                cronOwnerId={request.cronOwnerId}
                onCollect={() => handleRedirectDataCollection(request.cronId)}
                onCancel={() => handleOpenCancelRequest(request.cronId)}
                onStudyValidation={() => handleRedirectStudyValidation(request.cronId)}
                onViewStudyValidation={() => handleRedirectViewStudyValidation(request.cronId)}
                onPreviewCollectingData={() =>
                  // handleOpenPreviewCollectingData(request.cronId, 'edit')
                  handleRedirectViewRequest(request.cronId)
                }
                onPreviewCollectDelay={() => handleRedirectViewCollectInDelay(request.cronId)}
                onEditRequest={() => handleRedirectEditRequest(request.cronId)}
                onObsolete={() => handleObsolete(request.cronId)}
                onAvNav={() => handleRedirectAvNav(request.cronId)}
              />
            </>
          ),
        },
      ];
    });
  }, [requests, t, i18n.language]);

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

  if (requests && requests.length === 0 && !reqCode && !reqStatus && !reqWorInsDocNumber && !reqCronId) {
    return (
      <EmptyStateContainer>
        <EmptyState.Title>{NoCronoanalysisRegisteredEnum.Title}</EmptyState.Title>
        <EmptyState.Description>
          {NoCronoanalysisRegisteredEnum.Description}{' '}
          <strong>{NoCronoanalysisRegisteredEnum.Button}</strong>.
        </EmptyState.Description>
        {hasRole('chronoanalysis:create') && (
          <Button type="button" onClick={onCreate} startIcon={<AddIcon />} variant="contained">
            {NoCronoanalysisRegisteredEnum.Button}
          </Button>
        )}
      </EmptyStateContainer>
    );
  }

  if (requests && requests.length === 0 && (!!reqCode || !!reqStatus || !!reqWorInsDocNumber || !!reqCronId)) {
    return (
      <EmptyStateContainer>
        <NotFoundIcon />
        <EmptyState.Title>{NotFoundCronoanalysisEnum.Title}</EmptyState.Title>
        <EmptyState.Description>{NotFoundCronoanalysisEnum.Description}</EmptyState.Description>
      </EmptyStateContainer>
    );
  }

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

      {openPreviewCollectingData.id && (
        <ModalPreviewCollectingData
          handleClose={closePreviewCollectingData}
          id={openPreviewCollectingData.id}
          isOpen={openPreviewCollectingData.status}
        />
      )}

      {openEditRequest.id && (
        <ModalEditRequest
          isOpen={openEditRequest.status}
          id={openEditRequest.id}
          handleClose={closeEditRequest}
          mode="edit"
          handleSuccess={handleSuccessEditRequestAlert}
          handleEdit={handleEditRequestMode}
        />
      )}

      {openCancelRequest.id && (
        <ModalCancelRequest
          isOpen={openCancelRequest.status}
          id={openCancelRequest.id}
          handleClose={closeCancelRequest}
          handleSuccess={updateStatusSuccessAlert}
        />
      )}
    </>
  );
}
