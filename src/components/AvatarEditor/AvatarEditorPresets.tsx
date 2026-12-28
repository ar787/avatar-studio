import Box from '@mui/material/Box';
import Chip from '@ui/components/Chip';
import type { PresetType } from './hooks/useAvatarEditor';

type Preset = {
  key: PresetType;
  label: string;
};

const PRESETS: Preset[] = [
  { key: 'grayscale', label: 'Grayscale' },
  { key: 'sepia', label: 'Sepia' },
  { key: 'vintage', label: 'Vintage' },
  { key: 'kodachrome', label: 'Kodachrome' },
  { key: 'brownie', label: 'Brownie' },
  { key: 'polaroid', label: 'Polaroid' },
  { key: 'blackwhite', label: 'Black & White' },
  { key: 'invert', label: 'Invert' },
];

type Props = {
  active: PresetType | null;
  onSelect: (preset: PresetType | null) => void;
};

export function AvatarEditorPresets({ active, onSelect }: Readonly<Props>) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 1,
        justifyContent: 'center',
      }}
    >
      {PRESETS.map(({ key, label }) => (
        <Chip
          key={key}
          label={label}
          selected={active === key}
          onClick={() => onSelect(active === key ? null : key)}
        />
      ))}
    </Box>
  );
}
