import { StudyValidationCharts } from '@/features/StudyValidation/components/Study/components/Charts';
import { StudyValidationRequestData } from '@/features/StudyValidation/components/Study/components/RequestData';
import { StudyResponse } from '../types/study';
import { StudyValidationCollectSummary } from './CollectSummary';
// import { StudyValidationTimeHc } from './TimeHC';

type StudyValidationProps = {
  data?: StudyResponse;
  isLoading: boolean;
  isStatus?: boolean;
};

export function StudyValidation({ isLoading, data, isStatus }: StudyValidationProps) {  
  return (
    <>
      <StudyValidationRequestData data={data} isLoading={isLoading} isStatus={isStatus} />
      {!isLoading && (
        <>
          <StudyValidationCollectSummary data={data} />
          <StudyValidationCharts data={data} />
          {/* <StudyValidationTimeHc data={data} /> */}
        </>
      )}
    </>
  );
}
