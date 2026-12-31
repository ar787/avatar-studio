import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import CheckIcon from '@mui/icons-material/Check';
import DownloadIcon from '@mui/icons-material/FileDownloadOutlined';

import { useDownloadAd } from '@hooks/useDownloadAd';
import { useNotification } from '@hooks/useNotification';
import { trackArtworkDownload } from '@/services/analytics';
import { downloadPublicFile } from '@/services/api/download.api';
import type { SteamPiece, SteamPieceId } from '@/types/artwork';
import { saveBlob } from '@/utils/saveBlob';
import Button from '@ui/components/Button';
import GlassIconButton from '@ui/components/GlassIconButton';
import { PIECE_NAMES, STEAM_MAX_FILE_BYTES } from './showcases';

type SteamFilesProps = {
  pieces: SteamPiece[];
  fileName: string;
};

const megabytes = (bytes: number) => `${(bytes / 1_000_000).toFixed(1)} MB`;

export default function SteamFiles({
  pieces,
  fileName,
}: Readonly<SteamFilesProps>) {
  const notify = useNotification();
  const unlockDownload = useDownloadAd();
  const [loadingIds, setLoadingIds] = useState<SteamPieceId[]>([]);

  const isBelowLimit = pieces.every(
    ({ bytes }) => bytes <= STEAM_MAX_FILE_BYTES,
  );

  const loadFiles = (selected: SteamPiece[]) =>
    Promise.all(
      selected.map(async (piece) => ({
        ...piece,
        blob: await downloadPublicFile(piece.url).catch(() => null),
      })),
    );

  const handleDownload = async (selected: SteamPiece[]) => {
    setLoadingIds(selected.map(({ id }) => id));
    const files = await loadFiles(selected);
    const isUnlocked =
      files.every(({ blob }) => !blob) || (await unlockDownload(pieces[0].url));
    setLoadingIds([]);
    if (!isUnlocked) return;

    for (const { id, url, blob } of files) {
      if (blob) {
        saveBlob(blob, `${fileName}-${id}.gif`);
      } else if (!window.open(url, '_blank')) {
        notify.error('Download failed. Please try again later.');
      }
    }
    trackArtworkDownload(fileName);
  };

  return (
    <Box component="section">
      <Typography variant="h3" component="h2">
        Save for Steam
      </Typography>
      <Box
        component="ul"
        sx={{
          m: 0,
          mt: 1.25,
          px: 2,
          py: 0.5,
          listStyle: 'none',
          borderRadius: '20px',
          backgroundColor: 'surface.background',
        }}
      >
        {pieces.map((piece) => (
          <Box
            component="li"
            key={piece.id}
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
              py: 1.25,
              '&:not(:last-child)': {
                borderBottom: '1px solid',
                borderColor: 'surface.border',
              },
            }}
          >
            <Box>
              <Typography variant="subtitle2" component="p">
                {PIECE_NAMES[piece.id]}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {piece.width} × {piece.height} GIF · {megabytes(piece.bytes)}
              </Typography>
            </Box>
            {pieces.length > 1 && (
              <GlassIconButton
                size="small"
                aria-label={`Download ${PIECE_NAMES[piece.id].toLowerCase()}`}
                loading={loadingIds.includes(piece.id)}
                onClick={() => handleDownload([piece])}
              >
                <DownloadIcon fontSize="small" />
              </GlassIconButton>
            )}
          </Box>
        ))}
      </Box>
      <Button
        size="large"
        fullWidth
        loading={loadingIds.length === pieces.length}
        loadingPosition="start"
        startIcon={<DownloadIcon />}
        onClick={() => handleDownload(pieces)}
        sx={{ mt: 1.5 }}
      >
        {pieces.length > 1 ? 'Download both files' : 'Download the file'}
      </Button>
      {isBelowLimit && (
        <Stack
          direction="row"
          spacing={0.75}
          sx={{ mt: 1.25, alignItems: 'center', justifyContent: 'center' }}
        >
          <CheckIcon sx={{ fontSize: 18, color: 'primary.light' }} />
          <Typography variant="caption" color="text.secondary">
            Under Steam's 5 MB limit
          </Typography>
        </Stack>
      )}
    </Box>
  );
}
