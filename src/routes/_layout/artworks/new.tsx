import { createFileRoute } from '@tanstack/react-router';
import ArtworkCreationPage from '@/pages/ArtworkCreationPage';

export const Route = createFileRoute('/_layout/artworks/new')({
  component: ArtworkCreationPage,
});
