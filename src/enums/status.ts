export enum CronoAnalysisStatusEnum {
  CollectingData = 1,
  InCollection = 2,
  ApprovedOrWaitingForApproval = 3,
  FailedOrApproved = 4,
  WaitingForApprovalOrCancelled = 5,
  IndelayOrFailed = 6,
  IndelayRequest = 7,
  IndelayStudy = 8,
  Obsolete = 9,
}

export enum DefaulStatusEnum {
  Disabled = 'false',
  Enabled = 'true',
}

export const STATUS_CRONO: Record<number, string> = {
  1: 'Coletar dados',
  2: 'Em coleta',
  3: 'Aprovado',
  4: 'Reprovado',
  5: 'Cancelada',
  6: 'Aguardando aprovação',
  7: 'Coleta em atraso',
  8: 'Validação em atraso',
  9: 'Obsoleta'
} as const;

export enum AvNavStatusEnum {
  Draft = 1,
  InProgress = 2, 
  Completed = 3, 
  Canceled = 4, 
  Obsolete = 5, 
}

export const STATUS_AVNAV: Record<AvNavStatusEnum, string> = {
  [AvNavStatusEnum.Draft]: 'Rascunho',
  [AvNavStatusEnum.InProgress]: 'Em progresso',
  [AvNavStatusEnum.Completed]: 'Realizada',
  [AvNavStatusEnum.Canceled]: 'Canceled',
  [AvNavStatusEnum.Obsolete]: 'Obsoleta',
} as const;

export enum AvNavStatusRegistersEnum {
  Pending = 1, 
  InDelay = 2, 
  Done = 3, 
  Canceled = 4,
  Obsolete = 5
}

export const STATUS_AVNAV_REGISTERS: Record<AvNavStatusRegistersEnum, string> = {
  [AvNavStatusRegistersEnum.Pending]: 'Pendente',
  [AvNavStatusRegistersEnum.InDelay]: 'Em atraso',
  [AvNavStatusRegistersEnum.Done]: 'Realizada',
  [AvNavStatusRegistersEnum.Canceled]: 'Cancelada',
  [AvNavStatusRegistersEnum.Obsolete]: 'Obsoleta'
} as const;
