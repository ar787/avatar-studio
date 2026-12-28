import EmptyState from '@/components/EmptyState';
import Link from '@ui/components/Link';
import { ArtworksIcon } from '@ui/icons';

export default function ArtworkGone() {
  return (
    <EmptyState
      icon={<ArtworksIcon sx={{ fontSize: 44, color: 'text.secondary' }} />}
      title="This artwork is no longer available"
      description="Choose a different one, or create your own."
      action={<Link to="/artworks">See all artworks</Link>}
    />
  );
}
