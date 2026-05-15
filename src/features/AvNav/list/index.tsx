import { useQuery } from '@tanstack/react-query';
import { Container } from '../styles';
import { EmptyStateNotFoundContainer } from '../styles';
import { GetAvnavs } from '@/services/AvNav/get-avnavs';
import { ChangeEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { CollectionsHeader } from './components/Header';
import { CollectionFilterMock } from './components/Filters';
import { EmptyStateContainer } from '@/components/EmptyState/EmptyStateContainer';
import { EmptyState } from '@/components/EmptyState';
import { AvNavTable } from './components/Table';
import { useSearchParams } from 'react-router-dom';
import { NotFoundIcon } from '@/assets/icons/notFound';

export const AvNavList = () => {
  const { t, i18n } = useTranslation();
  const navigate = useSafeNavigate();

  const [searchParams, setSearchParams] = useSearchParams();

  const filterStatus = searchParams.get('Status');
  const filterCronId = searchParams.get('CronId');
  const filterAvNavId = searchParams.get('AvNavId');
  const filterInstruction = searchParams.get('WorkInsDocNumber');

const page = Number(searchParams.get('page') ?? 1);
const limit = Number(searchParams.get('limit') ?? 10);

  const hasFilters = !!filterStatus || !!filterCronId || !!filterAvNavId || !!filterInstruction;

  function handleRedirect(avnavId: number, typeAction: string, workId?: number) {    
    if (typeAction === 'view') {
      navigate(`/avnav/view?avnavId=${avnavId}`, { state: { avnavId } });
    } else if (typeAction === 'accompany') {
      navigate(`/avnav/accompany?avnavId=${avnavId}`, { state: { avnavId } });
    } else if (typeAction === 'draft') {
      if (workId) {
        navigate(`/avnav/analysis?cronId=${avnavId}&workId=${workId}`, { state: { cronId: avnavId, workId: workId }})
      } else {
        navigate(`/avnav/analysis?cronId=${avnavId}`, { state: { cronId: avnavId }});
      }
    }
  }

  const { data: result, isLoading, refetch } = useQuery({
    queryKey: [
      'Avnav-List',
      page,
      limit,
      filterStatus,
      filterCronId,
      filterAvNavId,
      filterInstruction,
    ],
    queryFn: () =>
      GetAvnavs({
        page,
        limit,
        Status: filterStatus ? Number(filterStatus) : undefined,
        CronId: filterCronId ? Number(filterCronId) : undefined,
        AvNavId: filterAvNavId ? Number(filterAvNavId) : undefined,
        WorkInsDocNumber: filterInstruction ?? undefined,
      }),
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

  return (
    <Container>
      <CollectionsHeader />
      <CollectionFilterMock />
      {result?.data.length !== 0 && (
        <AvNavTable
          result={result || null}
          isLoading={isLoading}
          onPaginate={handlePaginate}
          onPerPage={handlePerPage}
          onRedirect={handleRedirect}
          i18nLanguage={i18n.language}
          onRefetch ={refetch}
        />
      )}
      {!hasFilters && result?.data.length === 0 && (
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
          <EmptyStateContainer  style={{flexDirection: 'column'}}>
            <EmptyState.Title>{t('avnav.list.empty.none')}</EmptyState.Title>
            <EmptyState.Description
              style={{ textAlign: 'center',fontSize: '1rem' }}
            >
              {t('avnav.list.empty.description')}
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
