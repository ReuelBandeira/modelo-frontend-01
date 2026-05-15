import { downloadFiles } from '@/lib/axios';

interface DownloadAttachmentHeaders {
  url: string;
}

export async function downloadAttachment({ url }: DownloadAttachmentHeaders) {
  const { data } = await downloadFiles.get<Blob>(url, {
    responseType: 'blob',
  });

  return { data };
}
