import { useQuery } from '@tanstack/react-query';
//import { useCronoanalysisParams } from '@/features/Cronoanalysis/hooks/useParams';
import { ChangeEvent, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { Container } from '../styles';
import { EmptyStateNotFoundContainer } from '../styles';
import { CollectionsHeader } from './components/Header';
// import { CollectionFilterMock } from './components/Filters';
import { AvNavTable } from './components/Table';
import { EmptyState } from '@/components/EmptyState';
import { EmptyStateContainer } from '@/components/EmptyState/EmptyStateContainer';
import { GetAvnavMyPendings } from '@/services/AvNav/get-avnav-mypending';
import { useLocation, useSearchParams } from 'react-router-dom';
import { NotFoundIcon } from '@/assets/icons/notFound';
import { NoPendencysRegisteredEnum } from '@/features/Pendencys/enums/headers';

export const AvNavPendecysList = () => {
  const { t, i18n } = useTranslation();
  const navigate = useSafeNavigate();
  const location = useLocation();

  //const { page, limit, setSearchParams } = useCronoanalysisParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [key, setKey] = useState(location.pathname + location.search);

  const filterStatus = searchParams.get('Status');
  const filterCronId = searchParams.get('CronId');
  const filterAvNavId = searchParams.get('AvNavId');
  const filterInstruction = searchParams.get('WorkInsDocNumber');

  const page = Number(searchParams.get('page') ?? 1);
  const limit = Number(searchParams.get('limit') ?? 10);

  const hasFilters = !!filterStatus || !!filterCronId || !!filterAvNavId || !!filterInstruction;

  const { data: result, isLoading } = useQuery({
    queryKey: [
      'Avnav-List',
      page,
      limit,
      filterStatus,
      filterCronId,
      filterAvNavId,
      filterInstruction,
      location.pathname,
      location.search,
    ],
    queryFn: () =>
      GetAvnavMyPendings({
        page,
        limit,
        Status: filterStatus ? Number(filterStatus) : undefined,
        CronId: filterCronId ? Number(filterCronId) : undefined,
        AvNavId: filterAvNavId ? Number(filterAvNavId) : undefined,
        WorkInsDocNumber: filterInstruction ?? undefined,
      }),
    refetchOnMount: true,
    staleTime: 0,
  });

  function handlePaginate(pageIndex: number) {
    setSearchParams((prev) => {
      prev.set('page', (pageIndex + 1).toString());
      return prev;
    });
  }

  function handlePerPage(event: ChangeEvent<HTMLInputElement>) {
    setSearchParams((prev) => {
      prev.set('limit', event.target.value.toString());
      prev.set('page', '1');
      return prev;
    });
  }

  function handleRedirect(cronId: number, workId: number, avnavId: number, mask: number) {
    navigate(
      `/avnav/analysis?cronId=${cronId}&workId=${workId}&edit=true&avnav=${avnavId}&mask=${mask}`,
      {
        state: { cronId, workId, edit: true },
      }
    );
  }

  useEffect(() => {
    setKey(location.pathname + location.search);
  }, [location.pathname, location.search]);

  if (!result) return <div>No data</div>;

  const isPending = result.data.filter(
    (avnav: any) => avnav.avNav.status !== 0
    // avnav.avNav.status !== 3
  );

  const newData = {
    data: isPending,
    count: isPending.length,
    limit: result.limit,
    page: result.page,
    pages: result.pages,
  };

  return (
    <Container key={key}>
      <CollectionsHeader />
      {/* <CollectionFilterMock /> */}
      {newData.data.length > 0 && (
        <AvNavTable
          result={newData || null}
          isLoading={isLoading}
          onPaginate={handlePaginate}
          onPerPage={handlePerPage}
          onRedirect={handleRedirect}
          i18nLanguage={i18n.language}
        />
      )}
      {!hasFilters && newData.data.length === 0 && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            marginTop: '8rem',
          }}
        >
          <EmptyStateContainer style={{ flexDirection: 'column' }}>
            <EmptyState.Title>{t(NoPendencysRegisteredEnum.Title)}</EmptyState.Title>
            <EmptyState.Description style={{ textAlign: 'center',fontSize: '1rem' }}>
              {t(NoPendencysRegisteredEnum.Description)}
            </EmptyState.Description>
          </EmptyStateContainer>
        </div>
      )}
      {hasFilters && result?.data.length === 0 && (
        <EmptyStateNotFoundContainer>
          <NotFoundIcon />
          <EmptyState.Title>{t('common.emptyState.notFound.title')}</EmptyState.Title>
          <EmptyState.Description>
            {t('common.emptyState.notFound.description')}
          </EmptyState.Description>
        </EmptyStateNotFoundContainer>
      )}
    </Container>
  );
};
