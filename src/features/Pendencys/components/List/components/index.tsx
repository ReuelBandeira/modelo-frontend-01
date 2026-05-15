import { PendencysHeader } from './Header';
import { Container } from './styles'
import { yupResolver } from '@hookform/resolvers/yup';
import { FormProvider, useForm } from 'react-hook-form';
import { requestsSchema } from '@/features/validations/Request';
import { PendencysTable } from './Table';

export function Pendencys() {

  const methods = useForm({
    mode: 'onChange',
    reValidateMode: 'onChange',
    resolver: yupResolver(requestsSchema),
    defaultValues: {
      cronBranchId: 0,
      cronProductId: 0,
      cronWorkInstructionId: 0,
      cronRevisionVersion: '',
      cronUserId: 0,
      cronDeadLine: '',
    },
  });
  
  return (
    <FormProvider {...methods}>
      <Container>
        <PendencysHeader />
        <PendencysTable />
      </Container>
    </FormProvider>
  );
}
