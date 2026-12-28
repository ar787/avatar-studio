import {
  collection,
  getDocs,
  orderBy,
  query,
  type FirestoreDataConverter,
} from 'firebase/firestore/lite';

import { ContentPolicyError } from '@/services/api/avatar.api';
import { db } from '@/services/firebase';
import type {
  Artwork,
  ArtworkDescription,
  ArtworkSettings,
  OwnArtwork,
} from '@/types/artwork';
import { tokenManager } from '@/utils/tokenManager';

const artworkConverter: FirestoreDataConverter<Artwork> = {
  toFirestore: (artwork) => artwork,
  fromFirestore: (snapshot) => {
    const { name, previewUrl, posterUrl, pieces } = snapshot.data();
    return { id: snapshot.id, name, previewUrl, posterUrl, pieces };
  },
};

export const getArtworks = async () => {
  const artworks = collection(db, 'artworks').withConverter(artworkConverter);
  const snapshot = await getDocs(query(artworks, orderBy('position')));
  return snapshot.docs.map((doc) => doc.data());
};

export const getArtworkSettings = async () => {
  const response = await fetch('/api/v1/artworks/settings');

  if (!response.ok) {
    throw new Error('Failed to fetch artwork settings');
  }

  const result = await response.json();
  return result.data as ArtworkSettings;
};

export const getOwnArtworks = async () => {
  const token = await tokenManager.getToken();
  const response = await fetch('/api/v1/artworks/library', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error('Failed to fetch your artworks');
  }

  const result = await response.json();
  return result.data as OwnArtwork[];
};

export class InsufficientCreditsError extends Error {}

export class DailyLimitError extends Error {}

export const createArtwork = async (description: ArtworkDescription) => {
  const token = await tokenManager.getToken();
  const response = await fetch('/api/v1/artworks', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(description),
  });

  if (!response.ok) {
    const error = await response.json();
    if (error.status === 'ContentPolicyError') {
      throw new ContentPolicyError(error.message);
    }
    if (error.status === 'TooManyRequestsError') {
      throw new DailyLimitError(error.message);
    }
    if (error.message === 'Insufficient credits.') {
      throw new InsufficientCreditsError(error.message);
    }
    throw new Error(error.message);
  }

  const result = await response.json();
  return result.data as { artwork: OwnArtwork; remainingCredits: number };
};

export const getSteamFile = async (url: string) => {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error('Download failed');
  }

  return response.blob();
};
