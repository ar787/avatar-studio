import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import WarningIcon from '@mui/icons-material/WarningAmberRounded';

import AIBadge from '@/components/AIBadge';
import type { OwnArtwork } from '@/types/artwork';
import ArtworkPlaceholder from './ArtworkPlaceholder';
import ArtworkView from './ArtworkView';
import { TileLink } from './TileLink';

type OwnArtworksRowProps = {
  artworks: OwnArtwork[];
};

export default function OwnArtworksRow({
  artworks,
}: Readonly<OwnArtworksRowProps>) {
  return (
    <Box component="section">
      <Typography variant="h3" component="h2" sx={{ mb: 1.25 }}>
        Your artworks
      </Typography>
      <Box
        sx={{
          display: 'flex',
          gap: 1.25,
          mx: { xs: -2, sm: 0 },
          px: { xs: 2, sm: 0 },
          py: 0.5,
          my: -0.5,
          overflowX: 'auto',
          scrollbarWidth: 'none',
        }}
      >
        {artworks.map((artwork) => (
          <TileLink
            key={artwork.id}
            to="/artworks/library/$artworkId"
            params={{ artworkId: artwork.id }}
            aria-label={tileLabel(artwork)}
            sx={{ flexShrink: 0, width: { xs: 100, md: 128 } }}
          >
            <OwnArtworkTile artwork={artwork} />
          </TileLink>
        ))}
      </Box>
    </Box>
  );
}

const tileLabel = ({ status, media, prompt }: OwnArtwork) => {
  if (media) return `Open your artwork: ${prompt}`;
  return status === 'failed'
    ? "We couldn't make this artwork"
    : 'Your new artwork is in progress';
};

function OwnArtworkTile({ artwork }: Readonly<{ artwork: OwnArtwork }>) {
  if (artwork.media) {
    return (
      <ArtworkView media={artwork.media} alt="">
        <AIBadge />
      </ArtworkView>
    );
  }

  const isFailed = artwork.status === 'failed';
  const Icon = isFailed ? WarningIcon : AutoAwesomeIcon;

  return (
    <ArtworkPlaceholder isShimmering={!isFailed}>
      <Icon
        sx={{
          fontSize: 22,
          color: isFailed ? 'warning.main' : 'primary.light',
        }}
      />
      <Typography variant="caption" sx={{ fontWeight: 600 }}>
        {isFailed ? 'Failed' : 'Creating'}
      </Typography>
    </ArtworkPlaceholder>
  );
}
