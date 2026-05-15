export interface IWorkstationAvnav {
  workId: any;
  
  id: number;
  name: string;
  lob: number;
  amplitude: number;
  standardTime: number;
  bottleneck: {
    id: number;
    name: string;
    standardTime: number;
    amplitude: number;
  };
  isAvnav: {
    id: number,
    workId: number,
    cronId: number,
    status: number,
    maskType: number,
    createdAt: string,
    update: string | null
  } | null
}

export interface IWorkstationAvnavContent {
  data: IWorkstationAvnav[];
  count: number;
  limit: number;
  page: number;
  pages: number;
}