import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import type { AdjustState, PresetType } from '@/types/avatar';

const ADJUSTMENT_LABELS: Record<keyof AdjustState, string> = {
  brightness: 'Brightness',
  contrast: 'Contrast',
  saturation: 'Saturation',
  hueRotation: 'Hue',
  vibrance: 'Vibrance',
  blur: 'Blur',
};

function formatValue(value: number) {
  const pct = Math.round(value * 100);
  return pct > 0 ? `+${pct}%` : `${pct}%`;
}

type Props = {
  adjustments?: AdjustState;
  preset?: PresetType | null;
};

export function AvatarEditorBadges({ adjustments, preset }: Readonly<Props>) {
  const activeAdjustments = adjustments
    ? (Object.entries(adjustments) as [keyof AdjustState, number][]).filter(
        ([, v]) => Math.abs(v) >= 0.01,
      )
    : [];

  if (!preset && activeAdjustments.length === 0) return null;

  return (
    <Box
      sx={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        pointerEvents: 'none',
        p: 1,
        display: 'flex',
        flexWrap: 'wrap',
        gap: 0.5,
        background:
          'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 100%)',
      }}
    >
      {preset && (
        <Chip
          label={preset}
          size="small"
          sx={{
            bgcolor: 'primary.main',
            color: '#fff',
            fontSize: 11,
            height: 22,
            textTransform: 'capitalize',
            '& .MuiChip-label': { px: 1 },
          }}
        />
      )}
      {activeAdjustments.map(([key, value]) => (
        <Typography
          key={key}
          variant="caption"
          sx={{
            bgcolor: 'rgba(0,0,0,0.7)',
            color: '#fff',
            borderRadius: 999,
            px: 1,
            fontSize: 11,
            fontWeight: 600,
            lineHeight: '22px',
          }}
        >
          {ADJUSTMENT_LABELS[key]} {formatValue(value)}
        </Typography>
      ))}
    </Box>
  );
}
