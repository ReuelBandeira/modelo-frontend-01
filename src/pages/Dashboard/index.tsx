import { GetReportsByBuContent } from '@/@types/reports/chronoanalysis-by-bu';
import { GetReportsByLobContent } from '@/@types/reports/chronoanalysis-by-lob';
import { GetReportsByLobBuContent } from '@/@types/reports/chronoanalysis-by-lob-and-bu';
import { GetReportsByOwnerContent } from '@/@types/reports/chronoanalysis-by-owner';
import { PdfIcon } from '@/assets/icons/pdf';
import { CustomAreaChartLob } from '@/components/Charts/ComposedAreaLobChart';
import { CustomBarChartLobByBu } from '@/components/Charts/ComposedLobByBuChart';
import { CustomBarChartResponsible } from '@/components/Charts/ComposedResponsibleChart';
import { FilterDashboard } from '@/components/FilterDashboard';
import { Button } from '@/components/UI';
import { Card } from '@/components/UI/Card';
import {
  filterDashboardSchema,
  FilterDashboardSchema,
} from '@/features/validations/FilterDashboard';
import { IDashboard } from '@/interfaces/Dashboard/IDashboard';
import { GetReportsByBu } from '@/services/get-reports-by-bu';
import { GetReportsByLob } from '@/services/get-reports-by-lob';
import { GetReportsByLobBu } from '@/services/get-reports-by-lob-and-bu';
import { GetReportsByOwner } from '@/services/get-reports-by-owner';
import { Header } from '@components/Header';
import { yupResolver } from '@hookform/resolvers/yup';
import OpenInFullIcon from '@mui/icons-material/OpenInFull';
import { Box, Dialog, DialogContent, Divider, Grid2, IconButton, useTheme } from '@mui/material';
import '@mui/material/styles';
import dayjs from 'dayjs';
import { useEffect, useRef, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { Container, ContentValue, ContentViewAll } from '../Dashboard/styles';

import { NotFoundIcon } from '@/assets/icons/notFound';
import { CustomBarChartLob } from '@/components/Charts/ComposedLobChart';
import { ButtonsEnum } from '@/enums';
import { EmptyState } from '@components/EmptyState';
import { EmptyStateContainer } from '@features/Cronoanalysis/components/List/components/Table/styles';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { useSafeNavigate } from '@/hooks/useSafeNavigate';
import { CronoTooltip } from '@/components/UI/Tooltip';
import { InfoIcon } from 'lucide-react';

type TGetsReport = 'crono-bu' | 'crono-responsible' | 'lob-condition' | 'condition-lob-bu';
type TReports =
  | GetReportsByBuContent
  | GetReportsByOwnerContent
  | GetReportsByLobContent
  | GetReportsByLobBuContent;

export function DashboardPage() {
  const { t } = useTranslation();
  const theme = useTheme();
  const navigate = useSafeNavigate();
  const [openBu, setOpenBu] = useState(false);
  const [openOwner, setOpenOwner] = useState(false);
  const [openLob, setOpenLob] = useState(false);
  const [openLobBu, setOpenLobBu] = useState(false);
  const [dashboardData, setDashboardData] = useState<IDashboard>();
  const [isSelectFilter, setIsSelectFilter] = useState(false);

  const axisColor = theme.palette.graphs.font;

  const handleSearchResults = (data: IDashboard) => {
    setDashboardData(data);
    setIsSelectFilter(false);
  };

  const handleOpenModalBu = () => setOpenBu(true);
  const handleOpenModalOwner = () => setOpenOwner(true);
  const handleOpenModalLob = () => setOpenLob(true);
  const handleOpenModalLobBu = () => setOpenLobBu(true);
  const handleCloseModal = () => {
    setOpenBu(false);
    setOpenOwner(false);
    setOpenLob(false);
    setOpenLobBu(false);
  };

  const methods = useForm<FilterDashboardSchema>({
    defaultValues: {
      center: 0,
      startDate: dayjs().startOf('month').toISOString(),
      endDate: dayjs().endOf('month').toISOString(),
    },
    resolver: yupResolver(filterDashboardSchema),
    // mode: 'onChange',
    // reValidateMode: 'onChange',
  });

  useEffect(() => {
    const subscription = methods.watch((_value, { name }) => {
      if (name === 'center' || name === 'startDate' || name === 'endDate') {
        setDashboardData(undefined);
        setIsSelectFilter(true);
      }
    });

    return () => subscription.unsubscribe();
  }, [methods]);

  const handleRedirectReport = async (type: TGetsReport) => {
    let response: TReports;
    switch (type) {
      case 'crono-bu':
        response = await GetReportsByBu({
          BusId: 0,
          CenId: Number(methods.getValues('center')),
          DateEnd: methods.getValues('endDate'),
          DateStart: methods.getValues('startDate'),
          page: 1,
          limit: 10,
          temp: 'BU do dashboard',
        });
        if (!!response.data) {
          navigate('/reports', {
            state: {
              filterOptions: {
                type,
                center: methods.getValues('center'),
                startDate: methods.getValues('startDate'),
                endDate: methods.getValues('endDate'),
                buCrono: 0,
              },
              reportDataProp: response,
            },
          });
        }
        break;
      case 'crono-responsible':
        response = await GetReportsByOwner({
          CronOwnerId: 0,
          CronStatus: 0,
          CenId: Number(methods.getValues('center')),
          DateEnd: methods.getValues('endDate'),
          DateStart: methods.getValues('startDate'),
          page: 1,
          limit: 10,
          temp: 'Owner do filtro',
        });
        navigate('/reports', {
          state: {
            filterOptions: {
              type,
              center: methods.getValues('center'),
              startDate: methods.getValues('startDate'),
              endDate: methods.getValues('endDate'),
              responsible: '0',
              status: '0',
            },
            reportDataProp: response,
          },
        });
        break;
      case 'lob-condition':
        response = await GetReportsByLob({
          DataLob: 0,
          CenId: Number(methods.getValues('center')),
          DateEnd: methods.getValues('endDate'),
          DateStart: methods.getValues('startDate'),
          page: 1,
          limit: 10,
        });
        navigate('/reports', {
          state: {
            filterOptions: {
              type,
              center: methods.getValues('center'),
              startDate: methods.getValues('startDate'),
              endDate: methods.getValues('endDate'),
              lob: '0',
            },
            reportDataProp: response,
          },
        });
        break;
      case 'condition-lob-bu':
        response = await GetReportsByLobBu({
          BusId: 0,
          CenId: Number(methods.getValues('center')),
          DateEnd: methods.getValues('endDate'),
          DateStart: methods.getValues('startDate'),
          page: 1,
          limit: 10,
        });
        if (!!response.data) {
          navigate('/reports', {
            state: {
              filterOptions: {
                type,
                center: methods.getValues('center'),
                startDate: methods.getValues('startDate'),
                endDate: methods.getValues('endDate'),
                bu: 0,
              },
              reportDataProp: response,
            },
          });
        }
        break;
    }
  };

  const contentRef = useRef<HTMLDivElement>(null);
  const handleExportPDF = async () => {
    if (!contentRef.current) return;

    const clone = contentRef.current.cloneNode(true) as HTMLElement;
    const wrapper = document.createElement('div');

    wrapper.style.background = theme.palette.background.default;
    wrapper.appendChild(clone);
    document.body.appendChild(wrapper);

    const canvas = await html2canvas(contentRef.current, {
      useCORS: true,
      scale: 2,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pageWidth;
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    let position = 0;

    if (pdfHeight > pageHeight) {
      let heightLeft = pdfHeight;
      while (heightLeft > 0) {
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, pdfHeight);
        heightLeft -= pageHeight;
        position -= pageHeight;
        if (heightLeft > 0) pdf.addPage();
      }
    } else {
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    }

    pdf.save('dashboard.pdf');

    document.body.removeChild(wrapper);
  };

  const isBu = dashboardData?.chronoanalysisByBu || 0;
  const isReponsible = dashboardData?.chronoanalysisByResponsible || 0;
  const isLob = dashboardData?.chronoanalysisConditionByLob || 0;
  const isLobBu = dashboardData?.chronoanalysisLobByBu || 0;

  return (
    <FormProvider {...methods}>
      <Container>
        <Header.Container>
          <Header.About>
            <Header.ProjectName>{t('dashboard.header.title')}</Header.ProjectName>
            <Header.Title>{t('dashboard.header.subTitle')}</Header.Title>
          </Header.About>
          {(isBu || isReponsible || isLob || isLobBu) ? (
            <Header.Actions>
              <Button
                type="button"
                variant="contained"
                startIcon={<PdfIcon disabled={!dashboardData} />}
                // disabled={}
                onClick={handleExportPDF}
              >
                {t('common.export.pdf')}
              </Button>
            </Header.Actions>
          ): <></>}
        </Header.Container>
        <Box
          ref={contentRef}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            mt: '1rem',
            background: theme.palette.background.default,
            padding: '0.5rem',
          }}
        >
          <FilterDashboard onSearch={handleSearchResults} />
          <Grid2 container spacing={2} sx={{ marginTop: 0 }}>
            <Grid2 size={3}>
              <Card
              accordion={false}
                type="light"
                title={t('dashboard.cards.byBu.title')}
                description="Total"
                wrapperStyles={{
                  paddingLeft: '5px',
                  borderTop: `3px solid ${theme.palette.graphs.lineLight}`,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
                titleStyles={{ paddingLeft: '8px', fontSize: '1rem' }}
                descriptionStyles={{ paddingLeft: '8px' }}
              >
                <div style={{ flexGrow: 1 }} /> {/* Espaço empurrando o conteúdo pro final */}

                <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-end', flexDirection: 'column' }}>
                  <ContentValue $color={theme.palette.graphs.lineLight} style={{ display: 'flex', alignItems: 'center' }}>
                    {dashboardData?.qdtBuchronoanalysis || 0}
                    <p
                      style={{
                        fontWeight: 400,
                        display: 'flex',
                        alignItems: 'center',
                        marginLeft: 5,
                        marginRight: 5,
                      }}
                    >
                      /
                    </p>
                    <p style={{ fontSize: 35, fontWeight: 400, display: 'flex', alignItems: 'center' }}>
                      {dashboardData?.chronoanalysisByBu || 0}
                    </p>
                  </ContentValue>

                  <ContentViewAll
                    onClick={() =>
                      dashboardData?.listChronoanalysisByBu && handleRedirectReport('crono-bu')
                    }
                  >
                    {t('dashboard.cards.common.viewAll')}
                  </ContentViewAll>
                </div>
              </Card>
            </Grid2>
            <Grid2 size={3}>
              <Card
              accordion={false}
                type="light"
                title={t('dashboard.cards.byOwner.title')}
                description="Total"
                wrapperStyles={{
                  paddingLeft: '5px',
                  borderTop: `3px solid ${theme.palette.graphs.lightHover}`,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
                titleStyles={{ paddingLeft: '8px', fontSize: '1rem' }}
                descriptionStyles={{ paddingLeft: '8px' }}
              >
                <div style={{ flexGrow: 1 }} /> {/* Espaço empurrando o conteúdo pro final */}
                 <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-end', flexDirection: 'column' }}>
                  <ContentValue $color={theme.palette.graphs.lightHover}>
                  {dashboardData?.qdtResponsibleBuchronoanalysis || 0}
                  <p
                    style={{
                      fontWeight: 400,
                      display: 'flex',
                      alignItems: 'center',
                      marginLeft: 5,
                      marginRight: 5,
                    }}
                  >
                    /
                  </p>
                  <p
                    style={{ fontSize: 35, fontWeight: 400, display: 'flex', alignItems: 'center' }}
                  >
                    {dashboardData?.chronoanalysisByResponsible || 0}
                  </p>
                    </ContentValue>
                    <ContentViewAll
                      onClick={() =>
                        dashboardData?.listChronoanalysisByResponsible &&
                        handleRedirectReport('crono-responsible')
                      }
                    >
                      {t('dashboard.cards.common.viewAll')}
                    </ContentViewAll>
                 </div>
              </Card>
            </Grid2>

            <Grid2 size={3}>
              <Card
              accordion={false}
                type="light"
                title={t('dashboard.cards.byLob.title')}
                description="Total"
                wrapperStyles={{
                  paddingLeft: '5px',
                  borderTop: `3px solid ${theme.palette.buttons.primaryDefault}`,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
                titleStyles={{ paddingLeft: '8px', fontSize: '1rem' }}
                descriptionStyles={{ paddingLeft: '8px' }}
              >
                <div style={{ flexGrow: 1 }} /> {/* Espaço empurrando o conteúdo pro final */}
                <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-end', flexDirection: 'column' }}>
                  <ContentValue $color={theme.palette.buttons.primaryDefault}>
                    {/* {dashboardData?.qdtchronoanalysisAppoved || 0} */}
                    {dashboardData?.chronoanalysisLobByBu || 0}
                    <p
                      style={{
                        fontWeight: 400,
                        display: 'flex',
                        alignItems: 'center',
                        marginLeft: 5,
                        marginRight: 5,
                      }}
                    >
                      /
                    </p>
                    <p
                      style={{ fontSize: 35, fontWeight: 400, display: 'flex', alignItems: 'center' }}
                    >
                      {dashboardData?.chronoanalysisConditionByLob || 0}
                    </p>
                  </ContentValue>
                  <ContentViewAll
                    onClick={() =>
                      dashboardData?.listChronoanalysisConditionByLob &&
                      handleRedirectReport('lob-condition')
                    }
                  >
                    {t('dashboard.cards.common.viewAll')}
                  </ContentViewAll>
                </div>
              </Card>
            </Grid2>

            <Grid2 size={3}>
              <Card
              accordion={false}
                type="light"
                title={t('dashboard.cards.byLobBu.title')}
                description="Total"
                wrapperStyles={{
                  paddingLeft: '5px',
                  borderTop: `3px solid ${theme.palette.default.blackWhite}`,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
                titleStyles={{ paddingLeft: '8px' }}
                descriptionStyles={{ paddingLeft: '8px' }}
              >
                <div style={{ flexGrow: 1 }} /> {/* Espaço empurrando o conteúdo pro final */}
                <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-end', flexDirection: 'column' }}>
                  <ContentValue $color={theme.palette.default.blackWhite}>
                    {dashboardData?.chronoanalysisLobByBu || 0}
                    <p
                      style={{
                        fontWeight: 400,
                        display: 'flex',
                        alignItems: 'center',
                        marginLeft: 5,
                        marginRight: 5,
                      }}
                    >
                      /
                    </p>
                    <p
                      style={{ fontSize: 35, fontWeight: 400, display: 'flex', alignItems: 'center' }}
                    >
                      {dashboardData?.qdtchronoanalysisAppoved || 0}
                    </p>
                  </ContentValue>
                  <ContentViewAll
                    onClick={() =>
                      dashboardData?.listChronoanalysisLobByBu &&
                      handleRedirectReport('condition-lob-bu')
                    }
                  >
                    {t('dashboard.cards.common.viewAll')}
                  </ContentViewAll>
                </div>
              </Card>
            </Grid2>
          </Grid2>
          <Grid2 id="dashboards" container spacing={2} sx={{ marginTop: 2 }}>
            <Grid2 size={6}>
              <Card
              accordion={false}
                type="light"
                title={t('dashboard.cards.byBu.title')}
                description={t('dashboard.cards.byBu.description')}
                wrapperStyles={{ paddingLeft: '5px' }}
                titleStyles={{ paddingLeft: '8px', fontSize: '1rem' }}
                descriptionStyles={{ paddingLeft: '8px' }}
              >
                <Box sx={{ position: 'absolute', top: 8, right: 8 }}>
                  <Box sx={{ display: 'flex', gap: '.75rem' }}>
                    <CronoTooltip
                      direction="bottom"
                      text={t('dashboard.info.cronoBu')}
                      formIsValid={false}
                    >
                      <IconButton>
                        <InfoIcon fontSize="small" />
                      </IconButton>
                    </CronoTooltip>

                    <IconButton onClick={handleOpenModalBu} size="small">
                      <OpenInFullIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
                <div
                  style={{
                    height: 470,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {isSelectFilter ? (
                    <div>
                      <EmptyStateContainer>
                        <EmptyState.TitleCard>
                          {t('common.emptyState.changeFilter.alternativeTitle')}
                        </EmptyState.TitleCard>
                        <EmptyState.TitleCard>
                          {t('common.emptyState.changeFilter.alternativeTitleTwo')}
                        </EmptyState.TitleCard>
                        <EmptyState.Description>
                          {t('common.emptyState.changeFilter.description')}
                        </EmptyState.Description>
                      </EmptyStateContainer>
                    </div>
                  ) : !dashboardData || isBu === 0 ? (
                    <div>
                      <EmptyStateContainer>
                        <NotFoundIcon />
                        <EmptyState.TitleCard>
                          {t('common.emptyState.notFound.title')}
                        </EmptyState.TitleCard>
                        <EmptyState.Description>
                          {t('common.emptyState.notFound.description')}
                        </EmptyState.Description>
                      </EmptyStateContainer>
                    </div>
                  ) : (
                    <>
                      <CustomAreaChartLob data={dashboardData?.listChronoanalysisByBu ?? []} />
                    </>
                  )}
                </div>
              </Card>
            </Grid2>
            <Grid2 size={6}>
              <Card
              accordion={false}
                type="light"
                title={t('dashboard.cards.byOwner.title')}
                description={t('dashboard.cards.byOwner.description')}
                wrapperStyles={{ paddingLeft: '5px' }}
                titleStyles={{ paddingLeft: '8px', fontSize: '1rem' }}
                descriptionStyles={{ paddingLeft: '8px' }}
              >
                <Box sx={{ position: 'absolute', top: 8, right: 8 }}>
                  <Box sx={{ display: 'flex', gap: '.75rem' }}>
                    <CronoTooltip
                      direction="bottom"
                      text={t('dashboard.info.cronoResponsible')}
                      formIsValid={false}
                    >
                      <IconButton>
                        <InfoIcon fontSize="small" />
                      </IconButton>
                    </CronoTooltip>
                    <IconButton onClick={handleOpenModalOwner} size="small">
                      <OpenInFullIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
                <div
                  style={{
                    height: 470,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {isSelectFilter ? (
                    <div>
                      <EmptyStateContainer>
                        <EmptyState.TitleCard>
                          {t('common.emptyState.changeFilter.alternativeTitle')}
                        </EmptyState.TitleCard>
                        <EmptyState.TitleCard>
                          {t('common.emptyState.changeFilter.alternativeTitleTwo')}
                        </EmptyState.TitleCard>
                        <EmptyState.Description>
                          {t('common.emptyState.changeFilter.description')}
                        </EmptyState.Description>
                      </EmptyStateContainer>
                    </div>
                  ) : !dashboardData || isReponsible === 0 ? (
                    <div>
                      <EmptyStateContainer>
                        <NotFoundIcon />
                        <EmptyState.TitleCard>
                          {t('common.emptyState.notFound.title')}
                        </EmptyState.TitleCard>
                        <EmptyState.Description>
                          {t('common.emptyState.notFound.description')}
                        </EmptyState.Description>
                      </EmptyStateContainer>
                    </div>
                  ) : (
                    <>
                      <CustomBarChartResponsible
                        source={dashboardData?.listChronoanalysisByResponsible?.source ?? []}
                      />
                    </>
                  )}
                </div>
              </Card>
            </Grid2>
            <Grid2 size={6}>
              <Card
              accordion={false}
                type="light"
                title={t('dashboard.cards.byLob.title')}
                description={t('dashboard.cards.byLob.description')}
                wrapperStyles={{ paddingLeft: '5px' }}
                titleStyles={{ paddingLeft: '8px', fontSize: '1rem' }}
                descriptionStyles={{ paddingLeft: '8px' }}
              >
                <Box sx={{ position: 'absolute', top: 8, right: 8 }}>
                  <Box sx={{ display: 'flex', gap: '.75rem' }}>
                    <CronoTooltip
                      direction="bottom"
                      text={t('dashboard.info.lobCondition')}
                      formIsValid={false}
                    >
                      <IconButton>
                        <InfoIcon fontSize="small" />
                      </IconButton>
                    </CronoTooltip>
                    <IconButton onClick={handleOpenModalLob} size="small">
                      <OpenInFullIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
                {!dashboardData || isLob === 0 ? (
                  <></>
                ) : (
                  <div style={{ display: 'flex', justifyContent: 'end', marginBottom: '-1.7rem' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        marginRight: 20,
                        fontSize: 12,
                        fontWeight: 500,
                      }}
                    >
                      <div
                        style={{
                          width: 12,
                          height: 12,
                          backgroundColor: '#28a745',
                          marginRight: 5,
                          borderRadius: 10,
                        }}
                      ></div>
                      <span style={{ color: axisColor }}>
                        {t('dashboard.cards.byLob.caption.above')} 85%
                      </span>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        marginRight: 20,
                        fontSize: 12,
                        fontWeight: 500,
                      }}
                    >
                      <div
                        style={{
                          width: 12,
                          height: 12,
                          backgroundColor: '#ffc107',
                          marginRight: 5,
                          borderRadius: 10,
                        }}
                      ></div>
                      <span style={{ color: axisColor }}>
                        {t('dashboard.cards.byLob.caption.below')} 85%
                      </span>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        fontSize: 12,
                        fontWeight: 500,
                      }}
                    >
                      <div
                        style={{
                          width: 12,
                          height: 12,
                          backgroundColor: '#dc3545',
                          marginRight: 5,
                          borderRadius: 10,
                        }}
                      ></div>
                      <span style={{ color: axisColor }}>
                        {t('dashboard.cards.byLob.caption.below')} 75%
                      </span>
                    </div>
                  </div>
                )}
                <div
                  style={{
                    height: isLob ? 409 : 400,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {isSelectFilter ? (
                    <div>
                      <EmptyStateContainer>
                        <EmptyState.TitleCard>
                          {t('common.emptyState.changeFilter.alternativeTitle')}
                        </EmptyState.TitleCard>
                        <EmptyState.TitleCard>
                          {t('common.emptyState.changeFilter.alternativeTitleTwo')}
                        </EmptyState.TitleCard>
                        <EmptyState.Description>
                          {t('common.emptyState.changeFilter.description')}
                        </EmptyState.Description>
                      </EmptyStateContainer>
                    </div>
                  ) : !dashboardData || isLob === 0 ? (
                    <div>
                      <EmptyStateContainer>
                        <NotFoundIcon />
                        <EmptyState.TitleCard>
                          {t('common.emptyState.notFound.title')}
                        </EmptyState.TitleCard>
                        <EmptyState.Description>
                          {t('common.emptyState.notFound.description')}
                        </EmptyState.Description>
                      </EmptyStateContainer>
                    </div>
                  ) : (
                    <>
                      <CustomBarChartLob
                        labels={dashboardData?.listChronoanalysisConditionByLob.labels}
                        values={dashboardData?.listChronoanalysisConditionByLob.values}
                      />
                    </>
                  )}
                </div>
              </Card>
            </Grid2>
            <Grid2 size={6}>
              <Card
              accordion={false}
                type="light"
                title={t('dashboard.cards.byLobBu.title')}
                description={t('dashboard.cards.byLobBu.description')}
                wrapperStyles={{ paddingLeft: '5px' }}
                titleStyles={{ paddingLeft: '8px', fontSize: '1rem' }}
                descriptionStyles={{ paddingLeft: '8px' }}
              >
                <Box sx={{ position: 'absolute', top: 8, right: 8 }}>
                  <Box sx={{ display: 'flex', gap: '.75rem' }}>
                    <CronoTooltip
                      direction="bottom"
                      text={t('dashboard.info.conditionLobBu')}
                      formIsValid={false}
                    >
                      <IconButton>
                        <InfoIcon fontSize="small" />
                      </IconButton>
                    </CronoTooltip>
                    <IconButton onClick={handleOpenModalLobBu} size="small">
                      <OpenInFullIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
                <div
                  style={{
                    height: 400,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {isSelectFilter ? (
                    <div>
                      <EmptyStateContainer>
                        <EmptyState.TitleCard>
                          {t('common.emptyState.changeFilter.alternativeTitle')}
                        </EmptyState.TitleCard>
                        <EmptyState.TitleCard>
                          {t('common.emptyState.changeFilter.alternativeTitleTwo')}
                        </EmptyState.TitleCard>
                        <EmptyState.Description>
                          {t('common.emptyState.changeFilter.description')}
                        </EmptyState.Description>
                      </EmptyStateContainer>
                    </div>
                  ) : !dashboardData || isLobBu === 0 ? (
                    <div>
                      <EmptyStateContainer>
                        <NotFoundIcon />
                        <EmptyState.TitleCard>
                          {t('common.emptyState.notFound.title')}
                        </EmptyState.TitleCard>
                        <EmptyState.Description>
                          {t('common.emptyState.notFound.description')}
                        </EmptyState.Description>
                      </EmptyStateContainer>
                    </div>
                  ) : (
                    <>
                      <CustomBarChartLobByBu
                        labels={dashboardData?.listChronoanalysisLobByBu.labels}
                        values={dashboardData?.listChronoanalysisLobByBu.values}
                      />
                    </>
                  )}
                </div>
              </Card>
            </Grid2>
            <Dialog open={openBu} onClose={handleCloseModal} fullWidth maxWidth="xl">
              <DialogContent>
                <h2>{t('dashboard.cards.byBu.title')}</h2>
                <h4>{t('dashboard.cards.byBu.description')}</h4>
                <div
                  style={{
                    height: 500,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {isSelectFilter ? (
                    <div>
                      <EmptyStateContainer>
                        <EmptyState.TitleCard>
                          {t('common.emptyState.changeFilter.alternativeTitle')}
                        </EmptyState.TitleCard>
                        <EmptyState.TitleCard>
                          {t('common.emptyState.changeFilter.alternativeTitleTwo')}
                        </EmptyState.TitleCard>
                        <EmptyState.Description>
                          {t('common.emptyState.changeFilter.description')}
                        </EmptyState.Description>
                      </EmptyStateContainer>
                    </div>
                  ) : !dashboardData || isBu === 0 ? (
                    <div>
                      <EmptyStateContainer>
                        <NotFoundIcon />
                        <EmptyState.TitleCard>
                          {t('common.emptyState.notFound.title')}
                        </EmptyState.TitleCard>
                        <EmptyState.Description>
                          {t('common.emptyState.notFound.description')}
                        </EmptyState.Description>
                      </EmptyStateContainer>
                    </div>
                  ) : (
                    <>
                      <CustomAreaChartLob data={dashboardData?.listChronoanalysisByBu ?? []} />
                    </>
                  )}
                </div>
                <Divider></Divider>
                <span style={{ display: 'flex', justifyContent: 'end', marginTop: 15 }}>
                  <Button onClick={handleCloseModal} variant="outlined">
                    {t(ButtonsEnum.Close)}
                  </Button>
                </span>
              </DialogContent>
            </Dialog>
            <Dialog open={openOwner} onClose={handleCloseModal} fullWidth maxWidth="xl">
              <DialogContent>
                <h2>{t('dashboard.cards.byOwner.title')}</h2>
                <h4>{t('dashboard.cards.byOwner.description')}</h4>
                <div
                  style={{
                    height: 400,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {isSelectFilter ? (
                    <div>
                      <EmptyStateContainer>
                        <EmptyState.TitleCard>
                          {t('common.emptyState.changeFilter.alternativeTitle')}
                        </EmptyState.TitleCard>
                        <EmptyState.TitleCard>
                          {t('common.emptyState.changeFilter.alternativeTitleTwo')}
                        </EmptyState.TitleCard>
                        <EmptyState.Description>
                          {t('common.emptyState.changeFilter.description')}
                        </EmptyState.Description>
                      </EmptyStateContainer>
                    </div>
                  ) : !dashboardData || isReponsible === 0 ? (
                    <div>
                      <EmptyStateContainer>
                        <NotFoundIcon />
                        <EmptyState.TitleCard>
                          {t('common.emptyState.notFound.title')}
                        </EmptyState.TitleCard>
                        <EmptyState.Description>
                          {t('common.emptyState.notFound.description')}
                        </EmptyState.Description>
                      </EmptyStateContainer>
                    </div>
                  ) : (
                    <>
                      <CustomBarChartResponsible
                        source={dashboardData?.listChronoanalysisByResponsible?.source ?? []}
                      />
                    </>
                  )}
                </div>
                <Divider></Divider>
                <span style={{ display: 'flex', justifyContent: 'end', marginTop: 15 }}>
                  <Button onClick={handleCloseModal} variant="outlined">
                    {t(ButtonsEnum.Close)}
                  </Button>
                </span>
              </DialogContent>
            </Dialog>
            <Dialog open={openLob} onClose={handleCloseModal} fullWidth maxWidth="xl">
              <DialogContent>
                <h2>{t('dashboard.cards.byLob.title')}</h2>
                <h4>{t('dashboard.cards.byLob.description')}</h4>
                {!dashboardData || isLob === 0 ? (
                  <></>
                ) : (
                  <div style={{ display: 'flex', justifyContent: 'end', marginBottom: '-5px' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        marginRight: 20,
                        fontSize: 12,
                        fontWeight: 500,
                      }}
                    >
                      <div
                        style={{
                          width: 12,
                          height: 12,
                          backgroundColor: '#dc3545',
                          marginRight: 5,
                          borderRadius: 10,
                        }}
                      ></div>
                      <span style={{ color: axisColor }}>
                        {t('dashboard.cards.byLob.caption.below')} 75%
                      </span>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        marginRight: 20,
                        fontSize: 12,
                        fontWeight: 500,
                      }}
                    >
                      <div
                        style={{
                          width: 12,
                          height: 12,
                          backgroundColor: '#ffc107',
                          marginRight: 5,
                          borderRadius: 10,
                        }}
                      ></div>
                      <span style={{ color: axisColor }}>
                        {t('dashboard.cards.byLob.caption.below')} 85%
                      </span>
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        fontSize: 12,
                        fontWeight: 500,
                      }}
                    >
                      <div
                        style={{
                          width: 12,
                          height: 12,
                          backgroundColor: '#28a745',
                          marginRight: 5,
                          borderRadius: 10,
                        }}
                      ></div>
                      <span style={{ color: axisColor }}>
                        {t('dashboard.cards.byLob.caption.above')} 85%
                      </span>
                    </div>
                  </div>
                )}
                <div
                  style={{
                    height: 400,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {isSelectFilter ? (
                    <div>
                      <EmptyStateContainer>
                        <EmptyState.TitleCard>
                          {t('common.emptyState.changeFilter.alternativeTitle')}
                        </EmptyState.TitleCard>
                        <EmptyState.TitleCard>
                          {t('common.emptyState.changeFilter.alternativeTitleTwo')}
                        </EmptyState.TitleCard>
                        <EmptyState.Description>
                          {t('common.emptyState.changeFilter.description')}
                        </EmptyState.Description>
                      </EmptyStateContainer>
                    </div>
                  ) : !dashboardData || isLob === 0 ? (
                    <div>
                      <EmptyStateContainer>
                        <NotFoundIcon />
                        <EmptyState.TitleCard>
                          {t('common.emptyState.notFound.title')}
                        </EmptyState.TitleCard>
                        <EmptyState.Description>
                          {t('common.emptyState.notFound.description')}
                        </EmptyState.Description>
                      </EmptyStateContainer>
                    </div>
                  ) : (
                    <>
                      <CustomBarChartLob
                        labels={dashboardData?.listChronoanalysisConditionByLob.labels}
                        values={dashboardData?.listChronoanalysisConditionByLob.values}
                      />
                    </>
                  )}
                </div>
                <Divider></Divider>
                <span style={{ display: 'flex', justifyContent: 'end', marginTop: 15 }}>
                  <Button onClick={handleCloseModal} variant="outlined">
                    {t(ButtonsEnum.Close)}
                  </Button>
                </span>
              </DialogContent>
            </Dialog>
            <Dialog open={openLobBu} onClose={handleCloseModal} fullWidth maxWidth="xl">
              <DialogContent>
                <h2>{t('dashboard.cards.byLobBu.title')}</h2>
                <h4>{t('dashboard.cards.byLobBu.description')}</h4>
                <div
                  style={{
                    height: 400,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {isSelectFilter ? (
                    <div>
                      <EmptyStateContainer>
                        <EmptyState.TitleCard>
                          {t('common.emptyState.changeFilter.alternativeTitle')}
                        </EmptyState.TitleCard>
                        <EmptyState.TitleCard>
                          {t('common.emptyState.changeFilter.alternativeTitleTwo')}
                        </EmptyState.TitleCard>
                        <EmptyState.Description>
                          {t('common.emptyState.changeFilter.description')}
                        </EmptyState.Description>
                      </EmptyStateContainer>
                    </div>
                  ) : !dashboardData || isLobBu === 0 ? (
                    <div>
                      <EmptyStateContainer>
                        <NotFoundIcon />
                        <EmptyState.TitleCard>
                          {t('common.emptyState.notFound.title')}
                        </EmptyState.TitleCard>
                        <EmptyState.Description>
                          {t('common.emptyState.notFound.description')}
                        </EmptyState.Description>
                      </EmptyStateContainer>
                    </div>
                  ) : (
                    <>
                      <CustomBarChartLobByBu
                        labels={dashboardData?.listChronoanalysisLobByBu.labels}
                        values={dashboardData?.listChronoanalysisLobByBu.values}
                      />
                    </>
                  )}
                </div>
                <Divider></Divider>
                <span style={{ display: 'flex', justifyContent: 'end', marginTop: 15 }}>
                  <Button onClick={handleCloseModal} variant="outlined">
                    {t(ButtonsEnum.Close)}
                  </Button>
                </span>
              </DialogContent>
            </Dialog>
          </Grid2>
        </Box>
      </Container>
    </FormProvider>
  );
}
