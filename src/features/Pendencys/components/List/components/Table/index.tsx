import dayjs from 'dayjs';
import { ChangeEvent, useEffect, useMemo, useState } from 'react';

import { SxProps, Tooltip, Typography } from '@mui/material';
import { Theme } from '@mui/system';

import { useQuery } from '@tanstack/react-query';

import { Table, TableProps } from '@components/UI/Table';
import { Tag } from '@components/UI/Tag';

import { GetPendencys } from '@features/Pendencys/services/get-pendencys';

import { NotFoundIcon } from '@assets/icons/notFound.tsx';

import { EmptyState } from '@components/EmptyState';

import { CronoanalysisActions } from '@/features/Cronoanalysis/components/List/components/CronoanalysisActions';
import { EmptyStateContainer } from '@features/Cronoanalysis/components/List/components/Table/styles';

// import { STATUS_CRONO } from '@enums/status';

import { ModalPreviewCollectingData } from '@features/Cronoanalysis/components/List/components/ModalPreviewCollectingData';
import { useCronoanalysisParams } from '@features/Cronoanalysis/hooks/useParams';
import { CronoanalysisResponse } from '@features/Cronoanalysis/types/cronoanalysis';
// import { ModalEditRequest } from '../ModalEditCollectingData';
import { AlertEnum } from '@/features/Requests/enums';
import { descriptionSchema } from '@/features/validations/Request';
import { ModalEditRequest } from '@features/Cronoanalysis/components/List/components/ModalEditCollectingData';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
// import { ModalCancelRequest } from '../ModalCancelCronoanalysis';
import { TablesEnum } from '@/features/Cronoanalysis/enums/tables';
import { NoPendencysRegisteredEnum } from '@/features/Pendencys/enums/headers';
import { useStatus } from '@/hooks/useStatus';
import { ModalCancelRequest } from '@features/Cronoanalysis/components/List/components/ModalCancelCronoanalysis';
import { useLocation } from 'react-router-dom';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';

type ModalProps = {
  status: boolean;
  mode: 'edit' | 'preview' | null;
  id: number | null;
};

export function PendencysTable() {
  const { t, i18n } = useTranslation();
  const { STATUS_CRONO } = useStatus();
  const location = useLocation();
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
  const { page, limit, reqStatus, reqCode, reqWorInsDocNumber, setSearchParams } =
    useCronoanalysisParams();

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
    navigate(`/cronoanalysis/data-collection/cronid=${cronId}`, {
      state: { codRequest: cronId, previousPath: location.pathname },
    });
  }
  function handleOpenCancelRequest(id: number) {
    setOpenCancelRequest({ status: true, mode: null, id });
  }
  function closeCancelRequest() {
    setOpenCancelRequest({ status: false, mode: null, id: null });
  }
  function handleRedirectStudyValidation(cronId: number) {
    navigate(`/cronoanalysis/study-validation/cronid=${cronId}/mode=edit`, { state: { cronId: cronId, mode: 'edit', previousPath: location.pathname } });
  }
  function handleRedirectViewStudyValidation(cronId: number) {
    navigate(`/cronoanalysis/study-validation/cronid=${cronId}/mode=view`, { state: { cronId: cronId, mode: 'view', previousPath: location.pathname } });
  }
  function handleRedirectViewCollectInDelay(cronId: number) {
    navigate(`/cronoanalysis/collect-delay/cronid=${cronId}`, { state: { cronId, previousPath: location.pathname } });
  }
  function handleRedirectEditRequest(cronId: number) {
    navigate(`/cronoanalysis/edit/cronid=${cronId}`, { state: { cronId } });
  }
  function handleRedirectViewRequest(cronId: number) {
    navigate(`/cronoanalysis/view/cronid=${cronId}`, { state: { cronId } });
  }

  const methods = useForm({
    mode: 'onChange',
    reValidateMode: 'onChange',
    resolver: yupResolver(descriptionSchema),
    defaultValues: {
      cronDescription: '',
    },
  });

  function updateStatusSuccessAlert() {
    closeCancelRequest();
    methods.reset({
      cronDescription: '',
    });
    toast.success(t(AlertEnum.SuccessCancel));
    refetch();
  }

  const { data: result, isLoading, refetch  } = useQuery({
    queryKey: ['Pendencys-List', page, limit, reqCode, reqWorInsDocNumber, reqStatus],
    queryFn: () =>
      GetPendencys({
        page: page,
        limit: limit,
        CronStatus: reqStatus,
        Code: reqCode,
        WorInsDocNumber: reqWorInsDocNumber,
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

  useEffect(() => {
    setCollections(result?.data as CronoanalysisResponse[]);
  }, [result]);

  const headers = useMemo(() => {
    const list: TableProps['headers'] = [
      {
        children: 'ID',
        props: {
          align: 'left',
          sx: {
            // width: '7.375rem',
            // maxWidth: '7.375rem',
            // minWidth: '7.375rem',
            width: '6.46%',
            maxWidth: '6.46%',
            minWidth: '6.46%',
            fontSize: '0.875rem !important',
          },
        },
      },
      {
        children: <>{t(TablesEnum.Product)}</>,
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
        children: <>{t(TablesEnum.WorkInstruction)}</>,
        props: {
          align: 'left',
          sx: {
            width: '13.1875rem',
            maxWidth: '13.1875rem',
            minWidth: '13.1875rem',
            position: 'relative',
            fontSize: '0.875rem !important',
          },
        },
      },
      {
        children: <>{t(TablesEnum.ITReview)}</>,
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
        children: <>{t(TablesEnum.StudyReview)}</>,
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
        children: <> {t(TablesEnum.Deadline)}</>,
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
        children: 'Status',
        props: { sx: { width: '8rem', minWidth: '8rem', fontSize: '0.875rem !important' } },
      },
      {
        children: `${t(TablesEnum.Actions)}`,
        props: { sx: { width: '2.5rem', minWidth: '2.5rem', fontSize: '0.875rem !important' } },
      },
    ];
    return list;
  }, [t, requests]);

  const tableData = useMemo((): TableProps['data'] => {
    if (!requests) return [[]];

    return requests.map((request): TableProps['data'][number] => {
      return [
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
            />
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
      ],
    };
    return list;
  }, []);

  if (requests && requests.length === 0 && !reqCode && !reqStatus && !reqWorInsDocNumber) {
    return (
      <EmptyStateContainer>
        <EmptyState.Title>{t(NoPendencysRegisteredEnum.Title)}</EmptyState.Title>
        <EmptyState.Description>{t(NoPendencysRegisteredEnum.Description)}</EmptyState.Description>
      </EmptyStateContainer>
    );
  }

  if (requests && requests.length === 0 && (!!reqCode || !!reqStatus || !!reqWorInsDocNumber)) {
    return (
      <EmptyStateContainer>
        <NotFoundIcon />
        <EmptyState.Title>{t(NoPendencysRegisteredEnum.Title)}</EmptyState.Title>
        <EmptyState.Description>{t(NoPendencysRegisteredEnum.Description)}</EmptyState.Description>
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
