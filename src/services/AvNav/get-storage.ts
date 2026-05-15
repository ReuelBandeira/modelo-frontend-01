import { api } from '@lib/axios';

type GetStoragePresignedUrlProps = {
  url?: string;
  fileName?: string;
  studyId?: number;
  key?: string;
};

export type StoragePresignedUrlResponse = {
  url: string;
  key?: string;
};

export const GetStoragePresignedUrl = async ({
  url,
  fileName,
  studyId,
  key,
}: GetStoragePresignedUrlProps): Promise<StoragePresignedUrlResponse | null> => {
  try {

    const response = await api.get<StoragePresignedUrlResponse>(
      `/Storage/presigned-url`,
      {
        params: {
          url,
          fileName,
          studyId,
          key,
        },
      }
    );

    return response.data;
  } catch (e) {
    console.log(e);
    throw e;
  }
};
