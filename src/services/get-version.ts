import { api } from '@/lib/axios';

interface IVersionProps {
    version: string;
}

export async function GetVersion() {
  const response = await api.get<IVersionProps>(`/System/Version`);

  return response.data;
}
