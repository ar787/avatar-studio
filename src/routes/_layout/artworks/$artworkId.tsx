import { createFileRoute } from '@tanstack/react-router';
import ArtworkPage from '@/pages/ArtworkPage';

export const Route = createFileRoute('/_layout/artworks/$artworkId')({
  component: ArtworkPage,
});
