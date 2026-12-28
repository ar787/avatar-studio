import { useNavigate } from '@tanstack/react-router';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import WarningIcon from '@mui/icons-material/WarningAmberRounded';

import CreditsNote from '@/components/ArtworkCreation/CreditsNote';
import {
  BLOCKED_MESSAGE,
  useArtworkOrder,
} from '@/components/ArtworkCreation/useArtworkOrder';
import GenerateLabel from '@/components/AvatarCreation/GenerateLabel';
import { styleLabel } from '@/components/AvatarCreation/styles';
import EmptyState from '@/components/EmptyState';
import { changeDraft } from '@/store/artworkDraft/artworkDraftSlice';
import { useAppDispatch } from '@/store/hooks';
import type { OwnArtwork } from '@/types/artwork';
import Button from '@ui/components/Button';
import ArtworkDetails from './ArtworkDetails';
import ArtworkPlaceholder from './ArtworkPlaceholder';

type OwnArtworkDetailsProps = {
  artwork: OwnArtwork;
};

export default function OwnArtworkDetails({
  artwork,
}: Readonly<OwnArtworkDetailsProps>) {
  if (artwork.status === 'failed') return <FailedArtwork artwork={artwork} />;
  if (!artwork.media) return <PendingArtwork artwork={artwork} />;

  return (
    <ArtworkDetails
      media={artwork.media}
      name={artwork.prompt}
      fileName="my-artwork"
      avatarId={artwork.avatarId}
      isGenerated
    >
      <Box component="section">
        <Description artwork={artwork} />
        <Box sx={{ mt: 1.5 }}>
          <OrderAgain artwork={artwork} canTryAgain />
        </Box>
      </Box>
    </ArtworkDetails>
  );
}

function PendingArtwork({ artwork }: Readonly<OwnArtworkDetailsProps>) {
  return (
    <Stack spacing={3} sx={{ maxWidth: 480, mx: 'auto' }}>
      <Box role="status" sx={{ width: 260, alignSelf: 'center' }}>
        <ArtworkPlaceholder isShimmering borderRadius="14px">
          <AutoAwesomeIcon sx={{ fontSize: 34, color: 'primary.light' }} />
          <Typography variant="subtitle1" component="p">
            Creating your artwork
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Takes about a minute
          </Typography>
        </ArtworkPlaceholder>
      </Box>
      <Description artwork={artwork} />
      <Typography variant="caption" color="text.secondary">
        You can leave this page. Your artwork appears in Your artworks when it's
        ready. If something goes wrong, you get your credits back.
      </Typography>
    </Stack>
  );
}

function FailedArtwork({ artwork }: Readonly<OwnArtworkDetailsProps>) {
  const isBlocked = artwork.failure === 'blocked';

  return (
    <EmptyState
      icon={<WarningIcon color="warning" sx={{ fontSize: 40 }} />}
      title="We couldn't make this artwork"
      description={
        isBlocked
          ? "Artworks can't show real people, famous characters or graphic content. You have your credits back. Change your description and try again."
          : 'Something went wrong. You have your credits back.'
      }
      action={<OrderAgain artwork={artwork} canTryAgain={!isBlocked} />}
    />
  );
}

function Description({ artwork }: Readonly<OwnArtworkDetailsProps>) {
  return (
    <Box>
      <Typography sx={{ overflowWrap: 'anywhere' }}>
        “{artwork.prompt}”
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Style: {styleLabel(artwork.style)}
      </Typography>
    </Box>
  );
}

type OrderAgainProps = OwnArtworkDetailsProps & {
  canTryAgain: boolean;
};

function OrderAgain({ artwork, canTryAgain }: Readonly<OrderAgainProps>) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { price, credits, isShortOfCredits, isSending, isBlocked, order } =
    useArtworkOrder();

  const handleEdit = () => {
    const { prompt, style, avatarId } = artwork;
    dispatch(changeDraft({ prompt, style, avatarId }));
    navigate({ to: '/artworks/new' });
  };

  return (
    <Stack spacing={1.5}>
      <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
        <Button variant="outlined" onClick={handleEdit} sx={{ flexGrow: 1 }}>
          Edit
        </Button>
        {canTryAgain && (
          <Button
            variant="outlined"
            loading={isSending}
            disabled={isShortOfCredits}
            onClick={() => order(artwork)}
            sx={{ flexGrow: 1 }}
          >
            <GenerateLabel text="Try again" credits={price} />
          </Button>
        )}
      </Box>
      {isBlocked && (
        <Typography variant="body2" role="alert" color="warning">
          {BLOCKED_MESSAGE}
        </Typography>
      )}
      {canTryAgain && isShortOfCredits && (
        <CreditsNote price={price ?? 0} credits={credits ?? 0} />
      )}
    </Stack>
  );
}
