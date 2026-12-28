import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { keyframes } from '@mui/material/styles';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

import AIBadge from '@/components/AIBadge';
import AvatarImage from '@/components/AvatarImage';
import AvatarView from '@/components/AvatarView';
import Button from '@ui/components/Button';
import { useFileDownload } from '@hooks/useFileDownload';
import { useNotification } from '@hooks/useNotification';
import {
  useGeneratedAvatars,
  type SessionAvatar,
} from '@/hooks/queries/avatars';
import { downloadAvatarFromLibrary } from '@/services/api/download.api';
import type { AvatarDescription } from '@/types/avatar';
import GenerateLabel from './GenerateLabel';
import { styleLabel } from './styles';

type GenerationPanelProps = {
  pending?: AvatarDescription;
  avatar?: SessionAvatar;
  isOutOfCredits: boolean;
  onTryAgain: (description: AvatarDescription) => void;
};

export default function GenerationPanel({
  pending,
  avatar,
  isOutOfCredits,
  onTryAgain,
}: Readonly<GenerationPanelProps>) {
  if (pending) return <PendingAvatar {...pending} />;
  if (!avatar) return null;

  return (
    <FinishedAvatar
      key={avatar.url}
      avatar={avatar}
      isOutOfCredits={isOutOfCredits}
      onTryAgain={() =>
        onTryAgain({ prompt: avatar.prompt, style: avatar.style })
      }
    />
  );
}

const shimmer = keyframes({
  from: { backgroundPosition: '150% 0' },
  to: { backgroundPosition: '-50% 0' },
});

function PendingAvatar({ prompt, style }: Readonly<AvatarDescription>) {
  return (
    <Stack spacing={2}>
      <Box
        role="status"
        sx={{
          aspectRatio: '1',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 1,
          p: 2,
          borderRadius: '16px',
          textAlign: 'center',
          backgroundColor: 'surface.elevated',
          backgroundImage:
            'linear-gradient(110deg, transparent 35%, rgba(255, 255, 255, 0.08) 50%, transparent 65%)',
          backgroundSize: '200% 100%',
          animation: `${shimmer} 1.75s linear infinite`,
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        }}
      >
        <AutoAwesomeIcon sx={{ fontSize: 34, color: 'primary.light' }} />
        <Typography variant="subtitle1" component="p">
          Creating your avatar
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Usually about 10 seconds
        </Typography>
      </Box>
      <Description prompt={prompt} style={style} />
      <Typography variant="caption" color="text.secondary">
        The credit is only used once your avatar is ready. If something goes
        wrong, you keep it.
      </Typography>
    </Stack>
  );
}

type FinishedAvatarProps = {
  avatar: SessionAvatar;
  isOutOfCredits: boolean;
  onTryAgain: () => void;
};

function FinishedAvatar({
  avatar,
  isOutOfCredits,
  onTryAgain,
}: Readonly<FinishedAvatarProps>) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const notify = useNotification();
  const { generatedAvatars } = useGeneratedAvatars();
  const libraryName = generatedAvatars.find(
    ({ url }) => url === avatar.url,
  )?.name;
  const downloadAvatar = () => downloadAvatarFromLibrary(libraryName ?? '');

  const { handleDownload, loading } = useFileDownload({
    onDownload: downloadAvatar,
    onSuccess: () => {},
    onError: () => {
      notify.error('Download failed. Please try again later.');
    },
  });

  return (
    <Stack spacing={2}>
      <Box
        sx={{ position: 'relative', borderRadius: '16px', overflow: 'hidden' }}
      >
        <AvatarImage src={avatar.url} alt={avatar.prompt} />
        <AIBadge />
      </Box>
      <Description prompt={avatar.prompt} style={avatar.style} />
      <Stack spacing={1}>
        <Button
          size="large"
          fullWidth
          loading={loading}
          disabled={!libraryName}
          onClick={handleDownload}
        >
          Download
        </Button>
        <Button
          size="large"
          variant="outlined"
          fullWidth
          disabled={!libraryName}
          onClick={() => setPreviewOpen(true)}
        >
          Preview
        </Button>
        <Button
          size="large"
          variant="outlined"
          fullWidth
          disabled={isOutOfCredits}
          onClick={onTryAgain}
        >
          <GenerateLabel text="Try again" />
        </Button>
      </Stack>
      <AvatarView
        open={previewOpen}
        title="Your avatar"
        imageUrl={avatar.url}
        name={libraryName ?? ''}
        prompt={avatar.prompt}
        isGenerated
        onClose={() => setPreviewOpen(false)}
        onDownload={downloadAvatar}
      />
    </Stack>
  );
}

function Description({ prompt, style }: Readonly<AvatarDescription>) {
  return (
    <Box>
      <Typography sx={{ overflowWrap: 'anywhere' }}>“{prompt}”</Typography>
      <Typography variant="body2" color="text.secondary">
        Style: {styleLabel(style)}
      </Typography>
    </Box>
  );
}
