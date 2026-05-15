import { GetCreateCollection } from '@/features/DataCollection/services/get-create-collect';
import { GetFilial } from '@/features/Filials/services/get-filial';
import { FilialResponse } from '@/features/Filials/types/filials';
import { GetCronoanalysi } from '@/features/Cronoanalysis/services/get-cronoanalysi';
import { GetCronoanalysisContent } from '@/features/Cronoanalysis/types/cronoanalysis';
import { Samples } from '@/features/Requests/types/workinstructions';
import { dataCollectionSchema } from '@/features/validations/DataCollection';
import { yupResolver } from '@hookform/resolvers/yup';
import { useEffect, useRef, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { useLocation, useOutletContext, useParams } from 'react-router-dom';
import { DataCollectionSkeleton } from './DataCollectionSkeleton';
import { DataCollectionForm } from './Form';
import { ControlButtons } from './Form/ControlButtons';
import { DataCollectionHeader } from './Header';
import { Container } from './styles';
import { Workstations } from './Workstations';
import BigNumber from 'bignumber.js';
import { DataRequest } from './DataRequest';
import { useRangeStore } from '@/store/range';
import { useValidateAmplitudesOnLoad } from '@/hooks/useValidateAmplitudesOnLoad';
import { AutoScrollButton } from '@/components/UI/AutoScrollButton';
//import { GetWorkCollect } from '@/services/Recollect/get-recollect-workcollect';
import {GetCronRecollect} from '@services/Recollect/get-cronRecollect'

type ContextType = {
  scrollRef: React.RefObject<HTMLElement>;
};

export function DataCollection() {
  const [collect, setCollect] = useState<GetCronoanalysisContent>();
  const [busUnit, setBusUnit] = useState<FilialResponse>();
  const location = useLocation();
  const { state } = location;
  const { cronId: paramCronId } = useParams<{ cronId: string }>();
  const { scrollRef } = useOutletContext<ContextType>();

  // cronId pode vir do state ou da URL
  const splitUrl = paramCronId?.split('=')[1];
  const cronIdParam = state?.cronId ?? (splitUrl ? Number(splitUrl) : null);

  const [workCollect, setWorkCollect] = useState<any>();

  const fetchRequest = async () => {
    const response = await GetCronoanalysi({ id: cronIdParam });
    const newWorkInstructions = response.workInstructions.map((w) => {
      const formattedSamples = w.samples.map((sample: any) => {
        return {
          ...sample,
          samValue: sample.samValue === 0 ? '' : new BigNumber(sample.samValue).toFixed(2),
        };
      });

      return {
        ...w,
        samples: formattedSamples,
        workYield: w.workYield === 0 ? '' : new BigNumber(w.workYield).multipliedBy(100),
      };
    });

    setCollect({ ...response, workInstructions: newWorkInstructions });
    await fetchWorkCollect();
  };

  const fetchWorkCollect = async () => {
    if (!cronIdParam) return;

    const response = await GetCronRecollect({ cronId: cronIdParam });
    setWorkCollect(response);
  };

  console.log("workCollect", workCollect);
  
  const fetchNewCollect = async () => {
    const response = await GetCreateCollection({ id: cronIdParam });
    if (response.message === 'Created cronoanalysis request successfully.') await fetchRequest();
  };

  const fetchBusinessUnit = async (id: number) => {
    const response = await GetFilial({ id });
    setBusUnit(response);
  };

  const hasFetchedNewCollect = useRef(false);
  useEffect(() => {
    if (!collect) fetchRequest();
    else if (collect.workInstructions.length === 0 && !hasFetchedNewCollect.current) {
      hasFetchedNewCollect.current = true;
      setCollect(undefined);
      fetchNewCollect();
    }
  }, [collect]);

  const methods = useForm({
    mode: 'onChange',
    reValidateMode: 'onChange',
    criteriaMode: 'all',
    // reValidateMode: 'onBlur',
    resolver: yupResolver(dataCollectionSchema),
    defaultValues: {
      CronId: collect?.cronId || 0,
      // CronDescription: collect?.cronDescription || '',
      CronWorkStationId: collect?.cronWorkstationId || 0,
      CronStudyConducted: collect?.cronStudyConducted || '',
      CronTurnId: collect?.cronTurnId?.toString() || '',
      CronStudyReview: collect?.cronStudyReview || '',

      WorkInstructions: collect?.workInstructions || [],
    },
  });
  const { reset } = methods;

  useEffect(() => {
    useRangeStore.getState().resetPosts();
  }, []);

  useEffect(() => {
    if (location.pathname !== `/cronoanalysis/data-collection/cronid=${cronIdParam}`) {
      reset((prevValues) => ({
        ...prevValues,
        CronDescription: null,
      }));
    }
  }, [location.pathname, reset]);

  useEffect(() => {
    if (collect) {
      const newcronTurnId: any = collect.cronTurnId == 1 ? '' : collect.cronTurnId;
      reset({
        CronId: collect.cronId,
        // CronDescription: collect.cronDescription,
        CronWorkStationId: collect.cronWorkstationId,
        CronStudyConducted: collect.cronStudyConducted,
        CronTurnId: newcronTurnId.toString(),
        // CronTurnId: collect.cronTurnId.toString(),
        CronStudyReview: collect.cronStudyReview,

        WorkInstructions: collect.workInstructions.map((ws) => ({
          workCollect: ws.workCollect,
          workId: ws.workId,
          workAcronym: ws.workAcronym,
          workName: ws.workName,
          workDescription: ws.workDescription,
          workOperatorRegistration: ws.workOperatorRegistration,
          workOperatorName: ws.workOperatorName,
          workYield: ws.workYield.toString(),
          workMaximum: ws.workMaximum,
          workMinimum: ws.workMinimum,
          workDesvPad: ws.workDesvPad,
          workAverage: ws.workAverage,
          workAmplitude: ws.workAmplitude,
          workHcLine: ws.workHcLine,
          workEfficiency: ws.workEfficiency,
          workEs: ws.workEs,
          workFrequency: ws.workFrequency,
          workFrequencyProduct: Number(ws.workFrequencyProduct) > 1 ? ws.workFrequencyProduct : 1,
          workHc: ws.workHc,
          workAverageTime: ws.workAverageTime,
          workNormalizedTime: ws.workNormalizedTime,
          workStandardTime: ws.workStandardTime,
          workUph: ws.workUph,
          workYs: ws.workYs,
          workExceededAmplitude: Number(ws.workAmplitude) > 3 || false,
          samples: ws.samples.map((s: Samples) => ({
            samId: s.samId,
            samValue:
              s.samValue && s.samValue !== 0
                ? s.samValue < 10
                  ? '0' + s.samValue
                  : s.samValue
                : null,
          })),
        })),
      });
      fetchBusinessUnit(collect.cronCenterId);
    }
  }, [collect, reset]);

  useValidateAmplitudesOnLoad(collect);

  return (
    <>
      {collect && collect.workInstructions.length > 0 && busUnit ? (
        <FormProvider {...methods}>
          <Container style={{ position: 'relative' }}>
            <DataCollectionHeader req={collect} />
            <DataRequest data={collect} />
            <DataCollectionForm />
            <Workstations />
            <ControlButtons id={collect.cronId} />
          </Container>
          <AutoScrollButton scrollRef={scrollRef} />
        </FormProvider>
      ) : (
        <DataCollectionSkeleton />
      )}
    </>
  );
}
