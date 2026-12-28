import type { AvatarDescription } from './avatar';

export type SteamShowcase = 'artwork' | 'featuredArtwork';

export type SteamPieceId = 'main' | 'side' | 'featured';

export type SteamPiece = {
  id: SteamPieceId;
  url: string;
  bytes: number;
  width: number;
  height: number;
};

export type ArtworkMedia = {
  previewUrl: string;
  posterUrl: string;
  pieces: SteamPiece[];
};

export type Artwork = ArtworkMedia & {
  id: string;
  name: string;
};

export type ArtworkDescription = AvatarDescription & {
  avatarId: string | null;
};

export type OwnArtwork = ArtworkDescription & {
  id: string;
  status: 'queued' | 'making' | 'ready' | 'failed';
  failure: 'blocked' | 'unavailable' | 'error' | null;
  media: ArtworkMedia | null;
};

export type ArtworkSettings = {
  isCreateAvailable: boolean;
  price: number;
  promptMaxLength: number;
};
