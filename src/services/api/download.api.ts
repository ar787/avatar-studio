import { tokenManager } from '@/utils/tokenManager';

export const downloadPublicFile = async (url: string) => {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Download failed');
  }

  return response.blob();
};

export const downloadAvatarFromAlbum = async (
  albumId: string,
  avatarDocId: string,
): Promise<Blob> => {
  const token = await tokenManager.getToken();
  const response = await fetch(
    `/api/v1/albums/${albumId}/avatars/${avatarDocId}/download`,
    {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message ?? 'Download failed');
  }

  return response.blob();
};

export const downloadAvatarFromLibrary = async (fileName: string) => {
  const token = await tokenManager.getToken();
  const response = await fetch(`/api/v1/avatars/library/${fileName}/download`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message ?? 'Download failed');
  }

  const result = await response.blob();
  return result;
};
