import * as yup from 'yup'

export const recollectionSchema = yup.object({
  cronBranchId: yup.string().required("Campo obrigatório"),
  cronProductId: yup.string().required("Campo obrigatório"),
  cronWorkInstructionId: yup.string().required("Campo obrigatório"),
  itRevision: yup.string().required("Campo obrigatório"),
  cronUserId: yup.number().required("Campo obrigatório"),
  owner: yup.number().optional(),
  cronDeadLine: yup.string().required("Campo obrigatório"),
  cronRevison: yup.string().required("Campo obrigatório"),
  cronWorkstationId: yup
    .array()
    .of(yup.number().required()) 
    .min(1, 'Campo obrigatório')
    .required('Campo obrigatório'),
  cronDescription: yup.string().max(250).required("Campo obrigatório"),
});

export type RecollectionSchema = yup.InferType<typeof recollectionSchema>;