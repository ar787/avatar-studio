import { createFileRoute } from '@tanstack/react-router';
import ArtworksPage from '@/pages/ArtworksPage';

export const Route = createFileRoute('/_layout/artworks/')({
  component: ArtworksPage,
});
