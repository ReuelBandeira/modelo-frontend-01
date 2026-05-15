import { StudyValidationHeader } from '@/features/StudyValidation/components/Study/components/Header';

import { PdfIcon } from '@/assets/icons/pdf';
import { Button } from '@/components/UI';
import { WorkflowStatusAccordion } from '@/components/WorkFlow/WorkflowStatusAccordion';
import { GetStudy } from '@/features/StudyValidation/components/Study/services/get-study';
import { getActionsHistoric } from '@/services/Workflow/HistoricService';
import { Box, Typography } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useParams } from 'react-router-dom';
import { Container } from '../components/Study/components/styles';
import { StudyValidationControll } from './Controll';
import { DataCollect } from './DataCollect';
import logoTop64 from './logoTop64';
import { ModalStudyPdfPreview } from './ModalStudyPdfPreview';
import { StudyValidation } from './Study/components';
import { StudyValidationCharts } from './Study/components/Charts/indexPdf';
import { StudyValidationCollectSummary } from './Study/components/CollectSummary';
import { StudyValidationRequestData } from './Study/components/RequestData';
import { getActionsWorkFlow } from '@/services/Workflow/WorkflowService';
import { AutoScrollButton } from '@/components/UI/AutoScrollButton';
import { useOutletContext } from 'react-router-dom';

type ContextType = {
  scrollRef: React.RefObject<HTMLElement>;
};

export function StudyValidationTemplate() {
  const { t } = useTranslation();
  const [isStudy, setIsStudy] = useState(true);
  const [openPreview, setOpenPreview] = useState(false);
  const { state } = useLocation();
  const { cronId: paramCronId } = useParams<{ cronId: string }>();
  const [history, setHistory] = useState<any[]>([]);
  const [workflow, setWorkflow] = useState<any[]>([]);
  const { scrollRef } = useOutletContext<ContextType>();

  // cronId pode vir do state ou da URL
  const splitUrl = paramCronId?.split('=')[1]
  const cronIdParam = state?.cronId ?? (splitUrl ? Number(splitUrl) : null);
  
  const { data, isLoading } = useQuery({
    queryKey: ['Study-Validation', cronIdParam],
    queryFn: () => GetStudy({ id: cronIdParam }),
  });
  const isPdf =
    data?.cronoanalysisRequestDto?.cronStatus === 3 ||
    data?.cronoanalysisRequestDto?.cronStatus === 4 ||
    data?.cronoanalysisRequestDto?.cronStatus === 9;

  const isStatus =
    data?.cronoanalysisRequestDto?.cronStatus === 6 ||
    data?.cronoanalysisRequestDto?.cronStatus === 8;

  const CronId = data?.cronoanalysisRequestDto?.cronId;

  const getHistoricStatus = async () => {
    const moduleId = 1;
    const workflowid = 1;
    try {
      if (!CronId) {
        console.error('cronId is undefined');
        return;
      }
      const response = await getActionsHistoric(moduleId, workflowid, CronId);
      setHistory(response || []);
    } catch (error) {
      console.error('Erro ao buscar histórico do workflow:', error);
      setHistory([]);
    }
  };

  const getWorkflowStatus = async () => {
    const moduleId = 1;
    const workflowid = 1;
    try {
      if (!CronId) {
        console.error('cronId is undefined');
        return;
      }
      const response = await getActionsWorkFlow(moduleId, workflowid, CronId);
      setWorkflow((response || []).reverse());
    } catch (error) {
      console.error('Erro ao buscar histórico do workflow:', error);
      setWorkflow([]);
    }
  };

  useEffect(() => {
    getHistoricStatus();
    getWorkflowStatus();
  }, [CronId]);

  const amplitudes =
  data?.cronoanalysisRequestDto?.workInstructions?.map(
    (item: any) => item?.workAmplitude
  ) || [];

  return (
    <>
      <Container style={{ position: 'relative' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem', mt: '1rem' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <StudyValidationHeader isStudy={isStudy} dataCrono={data?.cronoanalysisRequestDto} />
            {isPdf && isStudy && (
              <>
                <Box data-hide-on-pdf>
                  <Button
                    type="button"
                    variant="contained"
                    startIcon={<PdfIcon disabled={false} />}
                    // onClick={handleExportPDF}
                    onClick={() => setOpenPreview(true)}
                  >
                    {t('common.export.pdf')}
                  </Button>
                </Box>
              </>
            )}
          </Box>
          {isStudy ? (
            <>
              <StudyValidation data={data} isLoading={isLoading} isStatus={isStatus} />
              <WorkflowStatusAccordion steps={workflow} historic={history} cronId={cronIdParam}/>
            </>
          ) : (
            <DataCollect
              dataStudy={data}
              dataCollect={data?.cronoanalysisRequestDto}
              isLoading={isLoading}
            />
          )}
          <StudyValidationControll
            onIsStudy={(value) => setIsStudy(value)}
            lob={data?.dataLob || 0}
            id={cronIdParam}
            cronUserId={data?.cronoanalysisRequestDto?.cronUserId ?? 0}
            cronUserName={data?.cronoanalysisRequestDto?.user?.keyUseName ?? ''}
            status={data?.cronoanalysisRequestDto?.cronStatus || 0}
            amplitude={amplitudes}
          />
          <Typography
            data-hide-crono-on-pdf
            sx={{
              marginLeft: '2rem',
              display: 'none',
              alignContent: 'center',
            }}
          >
            {t('study.export.description')}
          </Typography>
          {/* TODO: Refactor layout container */}
          {/* <div style={{ visibility: 'hidden', height: '0rem' }}></div> */}
        </Box>
        <AutoScrollButton scrollRef={scrollRef} />
      </Container>
      <ModalStudyPdfPreview
        open={openPreview}
        onClose={() => setOpenPreview(false)}
        content={
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="pdf-page-1">
              {/* Dados + header */}
              <Box
                component="img"
                src={logoTop64}
                alt="Logo Topo"
                sx={{
                  height: '200px',
                  width: 'auto',
                  marginTop: '-80px',
                  marginBottom: '-80px',
                  alignSelf: 'flex-start',
                }}
              />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <StudyValidationHeader
                  isStudy={isStudy}
                  dataCrono={data?.cronoanalysisRequestDto}
                />
                <Box sx={{ display: 'flex', marginRight: '2rem' }}>
                  <Typography sx={{ display: 'block' }}>{t('study.header.idCron')}</Typography>
                  <span style={{ color: '#0050E1', display: 'block', marginLeft: '0.3rem' }}>
                    {` ${CronId}`}
                  </span>
                </Box>
              </Box>
              <StudyValidationRequestData
                data={data}
                isLoading={isLoading}
                isStatus={isStatus}
                accordionPreview={true}
              />
              <StudyValidationCollectSummary data={data} accordionPreview={true} />
            </div>

            <div className="pdf-page-2" style={{ marginTop: '1rem' }}>
              {/* STD Time x Bottleneck + Posto + Média */}
              <StudyValidationCharts data={data} onlyFirstPart accordionPreview={true} />
            </div>

            <div className="pdf-page-3" style={{ marginTop: '1rem' }}>
              {/* Amplitude + Desvio Padrão */}
              <StudyValidationCharts data={data} onlySecondPart accordionPreview={true} />
             
            </div>
            
            <div className="pdf-page-4" style={{ marginTop: '1rem' }}>
              {/* STD Time x Bottleneck + Posto + Média */}
              <StudyValidationCharts data={data} onlyThirdPart accordionPreview={true} />
               <WorkflowStatusAccordion
                steps={workflow}
                historic={history}
                accordionPreview={true}
              />
              <Typography sx={{ marginTop: '1rem' }}>{t('study.export.description')}</Typography>
            </div>
          </Box>
        }
      />
    </>
  );
}
