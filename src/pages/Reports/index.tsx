import { Container } from '../Reports/styles';
import { Header } from '@components/Header';
import { EmptyStateContainer } from '@features/Cronoanalysis/components/List/components/Table/styles';
import { EmptyState } from '@components/EmptyState';
import { useTranslation } from 'react-i18next';
import { Caption } from '@/features/Collections/components/List/components/Caption';
import { ReportFilter } from '@/components/ReportFilter';
import { Box } from '@mui/material';
import { ReportsBuTable } from './Tables/tableBu';
import { ReportsOwnerTable } from './Tables/tableOwner';
import { ReportsLobTable } from './Tables/tableLob';
import { ReportsLobBuTable } from './Tables/tableLobBu';
import { useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { filterSchema, FilterSchema } from '@/features/validations/ReportFilter';
import dayjs from 'dayjs';
import { yupResolver } from '@hookform/resolvers/yup';
import { GetReportsByBuContent } from '@/@types/reports/chronoanalysis-by-bu';
import { GetReportsByOwnerContent } from '@/@types/reports/chronoanalysis-by-owner';
import { GetReportsByLobContent } from '@/@types/reports/chronoanalysis-by-lob';
import { GetReportsByLobBuContent } from '@/@types/reports/chronoanalysis-by-lob-and-bu';
import { NotFoundIcon } from '@assets/icons/notFound.tsx';
import { Button } from '@/components/UI';
import { XlsIcon } from '@assets/icons/xls';
import {
  postExportReportByBU,
  postExportReportByResponsible,
  postExportReportLobByCondition,
  postExportReportConditionByBu,
} from '@/services/Report';
import { useLocation } from 'react-router-dom';
import { DateFileName } from '@/utils/DateFileName';

type TReports =
  | GetReportsByBuContent
  | GetReportsByOwnerContent
  | GetReportsByLobContent
  | GetReportsByLobBuContent;

export function ReportsPage() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const { filterOptions, reportDataProp } = location.state || {};
  const [selectedOption, setSelectedOption] = useState<FilterSchema>();
  const [reportData, setReportData] = useState<TReports>();
  const [isSelectFilter, setIsSelectFilter] = useState(false);

  const handleSearchResults = (data: TReports, filterSchema: FilterSchema) => {
    setSelectedOption(filterSchema);
    setReportData(data);
    setIsSelectFilter(false);
  };

  const methods = useForm<FilterSchema>({
    defaultValues: {
      type: '',
      // bu: undefined,
      buCrono: undefined,
      buCondition: undefined,
      responsible: undefined,
      status: '',
      lob: '',
      center: undefined,
      startDate: dayjs().startOf('month').toISOString(),
      endDate: dayjs().endOf('month').toISOString(),
    },
    resolver: yupResolver(filterSchema),
    // mode: 'onChange',
  });

  useEffect(() => {
    if (reportDataProp) setReportData(reportDataProp);
    if (filterOptions) setSelectedOption(filterOptions);
  }, [reportDataProp, filterOptions]);

  console.log(filterOptions);
  

  useEffect(() => {
    const subscription = methods.watch((_value, { name }) => {
      if (
        name === 'buCrono' ||
        name === 'buCondition' ||
        // name === 'type' ||
        name === 'responsible' ||
        name === 'lob' ||
        name === 'center' ||
        name === 'startDate' ||
        name === 'endDate' ||
        name === 'status'
      ) {
        setReportData(undefined);
        setIsSelectFilter(true);
      }
    });

    return () => subscription.unsubscribe();
  }, [methods]);

  const ReportsTable = () => {
    return (
      <div>
        {selectedOption?.type === 'crono-bu' && (
          <ReportsBuTable data={reportData as GetReportsByBuContent} dataFilter={selectedOption} />
        )}
        {selectedOption?.type === 'crono-responsible' && (
          <ReportsOwnerTable
            data={reportData as GetReportsByOwnerContent}
            dataFilter={selectedOption}
          />
        )}
        {selectedOption?.type === 'lob-condition' && (
          <ReportsLobTable
            data={reportData as GetReportsByLobContent}
            dataFilter={selectedOption}
          />
        )}
        {selectedOption?.type === 'condition-lob-bu' && (
          <ReportsLobBuTable
            data={reportData as GetReportsByLobBuContent}
            dataFilter={selectedOption}
          />
        )}
      </div>
    );
  };

  const handleExportXls = async () => {
    let file;
    if (selectedOption) {
      switch (selectedOption.type) {
        case 'crono-bu':
          file = postExportReportByBU({
            busId: Number(selectedOption.buCrono),
            cenId: Number(selectedOption.center),
            dateStart: selectedOption.startDate,
            dateEnd: selectedOption.endDate,
            language: i18n.language === 'pt-BR' ? 'pt' : 'en',
          });
          break;
        case 'crono-responsible':
          file = postExportReportByResponsible({
            cronStatus: Number(selectedOption.status),
            cenId: Number(selectedOption.center),
            cronOwnerId: Number(selectedOption.responsible),
            dateStart: selectedOption.startDate,
            dateEnd: selectedOption.endDate,
            language: i18n.language === 'pt-BR' ? 'pt' : 'en',
          });
          break;
        case 'lob-condition':
          file = postExportReportLobByCondition({
            dataLob: Number(selectedOption.lob),
            cenId: Number(selectedOption.center),
            dateStart: selectedOption.startDate,
            dateEnd: selectedOption.endDate,
            language: i18n.language === 'pt-BR' ? 'pt' : 'en',
          });
          break;
        case 'condition-lob-bu':
          file = postExportReportConditionByBu({
            busId: Number(selectedOption.buCondition),
            cenId: Number(selectedOption.center),
            dateStart: selectedOption.startDate,
            dateEnd: selectedOption.endDate,
            language: i18n.language === 'pt-BR' ? 'pt' : 'en',
          });
          break;
        default:
          file = null;
          break;
      }

      if (!file) return;

      const blob = new Blob([await file], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);

      const dateToday = DateFileName(i18n.language);

      const nameReport = {
        'crono-bu': t('reports.fileName.cronoBu'),
        'crono-responsible': t('reports.fileName.cronoResponsible'),
        'lob-condition': t('reports.fileName.lobCondition'),
        'condition-lob-bu': t('reports.fileName.conditionLobBu'),
      };

      link.download = `${nameReport[selectedOption.type as keyof typeof nameReport]}_${dateToday}.xlsx`;
      link.click();
      URL.revokeObjectURL(link.href);
    }
  };

  const isExport = reportData?.data.length === 0 || reportData?.data.length === undefined;

  return (
    <FormProvider {...methods}>
      <Container>
        <Header.Container>
          <Header.About>
            <Header.ProjectName>{t('reports.header.title')}</Header.ProjectName>
            <Header.Title>{t('reports.header.subTitle')}</Header.Title>
          </Header.About>
          {!isExport ? (
            <Header.Actions>
              <Button
                type="button"
                variant="contained"
                startIcon={<XlsIcon disabled={isExport} />}
                // disabled={}
                onClick={handleExportXls}
              >
                {t('common.export.xls')}
              </Button>
            </Header.Actions>
          ) : (
            <></>
          )}
        </Header.Container>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '0rem', mt: '1rem' }}>
          <ReportFilter onSearch={handleSearchResults} />
          {/* {reportData && reportData?.data.length > 0 && <Caption />} */}
          {reportData && reportData?.data.length > 0 && (
            <>
              <Caption noMargin />
              <ReportsTable />
            </>
          )}
        </Box>
        {!selectedOption?.type && !isSelectFilter && (
          <EmptyStateContainer>
            <EmptyState.Title>{t('reports.emptyState.notData.title')}</EmptyState.Title>
            <EmptyState.Description>
              {t('reports.emptyState.notData.description')}
            </EmptyState.Description>
          </EmptyStateContainer>
        )}
        {isSelectFilter ? (
          <EmptyStateContainer>
            <EmptyState.Title>{t('common.emptyState.changeFilter.title')}</EmptyState.Title>
            <EmptyState.Description>
              {t('common.emptyState.changeFilter.description')}
            </EmptyState.Description>
          </EmptyStateContainer>
        ) : (
          reportData?.data.length === 0 &&
          !!selectedOption?.type && (
            <EmptyStateContainer>
              <NotFoundIcon />
              <EmptyState.Title>{t('common.emptyState.notFound.title')}</EmptyState.Title>
              <EmptyState.Description>
                {t('common.emptyState.notFound.description')}
              </EmptyState.Description>
            </EmptyStateContainer>
          )
        )}
      </Container>
    </FormProvider>
  );
}
