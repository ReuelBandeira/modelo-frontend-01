import { yupResolver } from '@hookform/resolvers/yup';
import { useQuery } from '@tanstack/react-query';
import { Controller, useForm } from 'react-hook-form';

import { GetRequest } from '@/features/Requests/services';

import {
  Backdrop,
  Fade,
  Grid2,
  Modal,
  // Select,
  Stack,
} from '@mui/material';

import { BoxModal, Form, Title } from './styles';

import { Badge } from '@/components/Badge';
import { Input } from '@/components/UI/Input';
import { Select } from '@/components/UI/Select';
import { Tag } from '@/components/UI/Tag';
import { STATUS_COLLECT } from '@/features/Collections/enums/status';
import { GetFilial } from '@/features/Filials/services/get-filial';
import { GetInstruction } from '@/features/Instructions/services/get-instruction';
import { GetProduct } from '@/features/Products/services/get-product';
import { GetResponsibles } from '@/features/Responsibles/services/get-responsibles';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs from 'dayjs';
import * as yup from 'yup';

type ModalEditRequestProps = {
  isOpen: boolean;
  id: number;
  labelField: string;
  handleClose: () => void;
};

export const collectionSchema = yup.object({
  cronUserId: yup.string(),
  cronDeadLine: yup.string(),
  cronBusName: yup.string(),
  cronProduct: yup.string(),
  workInstruction: yup.string(),
  workInsReview: yup.string(),
});

export type CollectionSchema = yup.InferType<typeof collectionSchema>;

export function ModalEditCollection({ handleClose, id, isOpen }: ModalEditRequestProps) {
  const today = dayjs().startOf('day');

  const { data: request } = useQuery({
    queryKey: ['Request-One', id],
    queryFn: () => GetRequest({ id }),
    enabled: isOpen,
  });

  const { data: resultFilial } = useQuery({
    queryKey: ['Filial-List'],
    queryFn: () => GetFilial({ id: request?.cronCenterId || 0 }),
    enabled: !!request,
  });

  const { data: resultProduct } = useQuery({
    queryKey: ['Product-List'],
    queryFn: () => GetProduct({ id: request?.cronProductId || 0 }),
    enabled: !!request,
  });

  const { data: resultWorkinstruction } = useQuery({
    queryKey: ['Instructions-List'],
    queryFn: () => GetInstruction({ id: request?.cronWorkstationId || 0 }),
    enabled: !!request,
  });

  const { data: resultResponsibles } = useQuery({
    queryKey: ['Responsible-List'],
    queryFn: () => GetResponsibles({ limit: 10, page: 1, name: '' }),
  });

  const { control } = useForm<CollectionSchema>({
    resolver: yupResolver(collectionSchema),
    values: {
      cronUserId:
        request && resultFilial && resultProduct && resultWorkinstruction
          ? `${request?.cronUserId}`
          : '',
      cronDeadLine:
        request && resultFilial && resultProduct && resultWorkinstruction
          ? request?.cronDeadLine
          : '',
      cronBusName:
        request && resultFilial && resultProduct && resultWorkinstruction
          ? resultFilial?.cenName
          : '',
      cronProduct:
        request && resultFilial && resultProduct && resultWorkinstruction
          ? resultProduct?.proCode + ' - ' + resultProduct?.proName
          : '',
      workInstruction:
        request && resultFilial && resultProduct && resultWorkinstruction
          ? `${resultWorkinstruction?.worInsDocNumber}`
          : '',
      workInsReview:
        request && resultFilial && resultProduct && resultWorkinstruction
          ? `${resultWorkinstruction?.worInsReviewNumber}`
          : '',
    },
  });

  return (
    <Modal
      closeAfterTransition
      slots={{ backdrop: Backdrop }}
      slotProps={{ backdrop: { timeout: 500 } }}
      open={isOpen}
      onClose={handleClose}
    >
      <Fade in={isOpen}>
        <BoxModal sx={{ position: 'relative' }}>
          <Form>
            <Title>{'Detalhes'}</Title>
            <Stack
              direction="row"
              spacing={2}
              sx={{ justifyContent: 'flex-start', alignItems: 'center' }}
            >
              {request && (
                <Tag $status={request.cronStatus} $mode="collection">
                  {STATUS_COLLECT[request?.cronStatus || 1]}
                </Tag>
              )}
              <Badge color="#5D5D5D" text={dayjs(request?.createdAt).format('DD/MM/YYYY') || ''} />
              <Badge color="#5D5D5D" text={resultFilial?.cenName || ''} />
            </Stack>
            <Grid2 container columnSpacing={3}>
              <Grid2 size={4}>
                <Input<CollectionSchema>
                  control={control}
                  controlName="cronBusName"
                  label="Filial"
                  id="cronBusName-input"
                  disabled
                />
              </Grid2>
              <Grid2 size={4}>
                <Input<CollectionSchema>
                  control={control}
                  controlName="cronProduct"
                  label="Produto"
                  id="cronProductId-input"
                  disabled
                />
              </Grid2>
              <Grid2 size={4}>
                <Input<CollectionSchema>
                  control={control}
                  controlName="workInstruction"
                  label="Instrução de trabalho"
                  id="cronWorkInstructionId-input"
                  disabled
                />
              </Grid2>
              <Grid2 size={4}>
                <Input<CollectionSchema>
                  control={control}
                  controlName="workInsReview"
                  label="Revisão da IT"
                  id="cronRevisionVersion-input"
                  disabled
                />
              </Grid2>
              <Grid2 size={12}>
                <Select<CollectionSchema>
                  control={control}
                  controlName="cronUserId"
                  id="responsible-input"
                  label="Responsável"
                  disabled
                  options={
                    resultResponsibles
                      ? resultResponsibles.data.map((res) => ({
                          value: res.keyUseId,
                          text: res.keyUseName,
                        }))
                      : []
                  }
                />
              </Grid2>
              <Grid2 size={4}>
                <Controller
                  name="cronDeadLine"
                  control={control}
                  render={({ field }) => (
                    <>
                      <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="pt-br">
                        <DatePicker
                          {...field}
                          label="Data limite"
                          minDate={today}
                          value={field.value ? dayjs(field.value) : null}
                          format="DD/MM/YYYY"
                          disabled
                        />
                      </LocalizationProvider>
                    </>
                  )}
                />
              </Grid2>
            </Grid2>
          </Form>
        </BoxModal>
      </Fade>
    </Modal>
  );
}
