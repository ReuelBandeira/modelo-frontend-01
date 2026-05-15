import { UploadVideoResponse } from '@/interfaces/AvNav/IUploadVideo';
import { api } from '@lib/axios';

type UploadVideoRequest = {
  avnavId: number;
  maskType: number;
  totalTime: number;
  filename?: string;
  file?: File;
};

type GetAvnavProps = {
  id: number;
  contentType?: string;
};

export const GetVideoUrl = async ({ id }: GetAvnavProps) => {
  try {
    if (!!id && id != undefined) {
      const response = await api.get<{url: string}>(
        `/AvNavStudy/video-url/${id}`
      );
      return response.data;
    }
    return null;
  } catch (e) {
    console.log(e);
    return null; 
  }
};

export const GetAttachedUrl = async ({ id, contentType }: GetAvnavProps) => {
  try {
    if (!!id && id != undefined) {
      const response = await api.get<string>(
        `/AvNavAction/attached-url/${id}?uploadMode=true&contentType=${contentType}`
      );
      return response.data;
    }
    return null;
  } catch (e) {
    console.log(e);
    return null; 
  }
};

export async function uploadToS3PresignedUrl(uploadUrl: string, file: File, pendency: boolean, onProgress ?: (percent: number) => void) {
  return new Promise((resolve, reject) => {    
    const xhr = new XMLHttpRequest();
   
    //monitora o progresso de upload
      if (onProgress) {
        xhr.upload.onprogress = (event) => {
          if (event.lengthComputable) {
            const percentComplete = (event.loaded /event.total) * 100;
            onProgress(percentComplete)
          }
        }
      }

      //configura handlers de conclusão e erro
        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 3000) {
            resolve(true)
          } else {
            reject(new Error(`S# upload faildes: ${xhr.status} - ${xhr.statusText}`))
          }
        }

         xhr.onerror = () => reject(new Error("Network error during S3 upload"));

         if (pendency === true) {
          //Executa a requisição
          xhr.open("PUT", uploadUrl);
    
          // O Content-Type precisa ser o mesmo usado na URL pré-assinada
          const contentType = file.type || 'application/octet-stream';          
          xhr.setRequestHeader("Content-Type", contentType);
    
          // S3 presigned URLs para PUT geralmente requerem que o body seja o arquivo puro
          xhr.send(file);
 
         } else {
          xhr.open("PUT", uploadUrl);
          xhr.setRequestHeader("Content-Type", 'video/mp4');
          xhr.send(file);
        }
  });
}

export async function uploadVideo({
  avnavId,
  maskType,
  totalTime,
  filename,
  file,
}: UploadVideoRequest): Promise<UploadVideoResponse> {
  if (file) {
    const urlResponse = await GetVideoUrl({ id: avnavId });
    if (!urlResponse?.url) {
      throw new Error('Video URL is null');
    }

    //await uploadToS3PresignedUrl(urlResponse.url, file);
  }
  
  const response = await api.patch<UploadVideoResponse>(
    `/AvNavStudy/${avnavId}`,
    {
      maskType,
      totalTime,
      filename: filename ?? 'teste.mp4',
    }
  );

  return response.data;
} 
