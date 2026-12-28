import { useState, type ReactNode } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import DownloadIcon from '@mui/icons-material/FileDownloadOutlined';
import EditIcon from '@mui/icons-material/EditOutlined';

import { useFileDownload } from '@hooks/useFileDownload';
import { useNotification } from '@hooks/useNotification';
import AIBadge from '@/components/AIBadge';
import AvatarImage from '@/components/AvatarImage';
import AvatarView from '@/components/AvatarView';
import GlassIconButton from '@ui/components/GlassIconButton';
import {
  AvatarEditorDialog,
  AvatarEditorBadges,
  type AdjustState,
  type PresetType,
} from '@/components/AvatarEditor';

type AvatarTileProps = {
  src: string;
  name: string;
  prompt?: string;
  avatarId: string;
  albumId?: string;
  adjustments?: AdjustState;
  preset?: PresetType | null;
  /** The last button of the tile, after Download and Edit. */
  extraAction: ReactNode;
  onDownload: () => Promise<Blob>;
};

/** A picture that the user made, with its buttons. */
export default function AvatarTile({
  src,
  name,
  prompt,
  avatarId,
  albumId,
  adjustments,
  preset,
  extraAction,
  onDownload,
}: Readonly<AvatarTileProps>) {
  const [viewOpen, setViewOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const notify = useNotification();

  const { handleDownload, loading } = useFileDownload({
    onDownload,
    onSuccess: () => {},
    onError: () => {
      notify.error('Download failed. Please try again later.');
    },
  });

  return (
    <>
      <Box
        sx={{
          position: 'relative',
          borderRadius: '14px',
          overflow: 'hidden',
          '& .avatar-tile-actions': {
            opacity: 0,
            transition: 'opacity 0.2s ease',
          },
          '&:hover .avatar-tile-actions, &:focus-within .avatar-tile-actions': {
            opacity: 1,
          },
          // A touch screen has no hover. There, a tap opens the picture with
          // Download and Edit, and the tile shows only the last button.
          '@media (hover: none)': {
            '& .avatar-tile-actions': { opacity: 1 },
            '& .avatar-tile-actions > :not(:last-child)': { display: 'none' },
          },
        }}
      >
        <ButtonBase
          onClick={() => setViewOpen(true)}
          aria-label="Open avatar"
          sx={{ display: 'block', width: '100%' }}
        >
          <AvatarImage src={src} alt={prompt ?? name} />
        </ButtonBase>

        <AIBadge />
        <AvatarEditorBadges adjustments={adjustments} preset={preset} />

        <Box
          className="avatar-tile-actions"
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            display: 'flex',
            gap: 0.75,
          }}
        >
          <GlassIconButton
            size="small"
            aria-label="Download avatar"
            onClick={handleDownload}
            loading={loading}
          >
            <DownloadIcon fontSize="small" />
          </GlassIconButton>
          <GlassIconButton
            size="small"
            aria-label="Edit avatar"
            onClick={() => setEditorOpen(true)}
          >
            <EditIcon fontSize="small" />
          </GlassIconButton>
          {extraAction}
        </Box>
      </Box>

      <AvatarView
        open={viewOpen}
        title="Your avatar"
        imageUrl={src}
        name={name}
        prompt={prompt}
        isGenerated
        onClose={() => setViewOpen(false)}
        onDownload={onDownload}
        onEdit={() => {
          setViewOpen(false);
          setEditorOpen(true);
        }}
      />

      <AvatarEditorDialog
        open={editorOpen}
        imageUrl={src}
        name={name}
        avatarId={avatarId}
        albumId={albumId}
        initialAdjustments={adjustments}
        initialPreset={preset}
        onClose={() => setEditorOpen(false)}
      />
    </>
  );
}
