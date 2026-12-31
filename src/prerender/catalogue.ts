import { collection, getDocs } from 'firebase/firestore/lite';

import { getArtworks } from '@/services/api/artwork.api';
import { db } from '@/services/firebase';
import type { Artwork } from '@/types/artwork';
import type { AvatarType } from '@/types/avatar';

export type Catalogue = {
  avatars: AvatarType[];
  artworks: Artwork[];
};

const getAvatars = async () => {
  const { docs } = await getDocs(collection(db, 'avatars'));
  return docs.map((doc): AvatarType => {
    const { name, imageUrl } = doc.data();
    return { name, imageUrl };
  });
};

export const getCatalogue = async (): Promise<Catalogue> => {
  const [avatars, artworks] = await Promise.all([getAvatars(), getArtworks()]);
  if (avatars.length === 0 || artworks.length === 0) {
    throw new Error('The catalogue is empty');
  }
  return { avatars, artworks };
};
