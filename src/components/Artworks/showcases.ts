import type { SteamPiece, SteamPieceId, SteamShowcase } from '@/types/artwork';

type Showcase = {
  value: SteamShowcase;
  label: string;
  width: number;
  height: number;
  pieces: SteamPieceId[];
  steps: string[];
};

const OPEN_UPLOAD =
  'On a computer, open Artwork on your Steam profile and choose Upload Artwork.';

export const SHOWCASES: Record<SteamShowcase, Showcase> = {
  artwork: {
    value: 'artwork',
    label: 'Artwork Showcase',
    width: 613,
    height: 800,
    pieces: ['main', 'side'],
    steps: [
      OPEN_UPLOAD,
      'Upload both files, each as its own artwork.',
      'In Edit Profile, add an Artwork Showcase and pick the main piece first.',
    ],
  },
  featuredArtwork: {
    value: 'featuredArtwork',
    label: 'Featured Artwork',
    width: 630,
    height: 945,
    pieces: ['featured'],
    steps: [
      OPEN_UPLOAD,
      'Upload the file and publish it.',
      'In Edit Profile, add a Featured Artwork Showcase and pick the file.',
    ],
  },
};

export const PIECE_NAMES: Record<SteamPieceId, string> = {
  main: 'Main piece',
  side: 'Side piece',
  featured: 'Featured piece',
};

export const STEAM_MAX_FILE_BYTES = 5_000_000;

export const showcasePieces = (
  pieces: SteamPiece[],
  showcase: SteamShowcase,
): SteamPiece[] =>
  SHOWCASES[showcase].pieces.flatMap((id) =>
    pieces.filter((piece) => piece.id === id),
  );

const SIDE_PIECE_START = '83.687%';
const MAIN_PIECE_END = `calc(${SIDE_PIECE_START} - max(1.142%, 3px))`;

export const PAIR_CLIP_PATH = `polygon(0 0, ${MAIN_PIECE_END} 0, ${MAIN_PIECE_END} 100%, ${SIDE_PIECE_START} 100%, ${SIDE_PIECE_START} 0, 100% 0, 100% 100%, 0 100%)`;
