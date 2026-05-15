export const STATUS_REQUEST: Record<number, string> = {
  1: 'requests.status.collectingData',
  2: 'requests.status.inCollection',
  3: 'requests.status.waitingForApproval',
  4: 'requests.status.approved',
  5: 'requests.status.cancelled',
  6: 'requests.status.failed',
  7: 'requests.status.indelay',
  9: 'requests.status.obsolete',
} as const;
