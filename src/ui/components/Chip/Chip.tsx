import MuiChip from '@mui/material/Chip';

export type ChipProps = {
  label: string;
  selected: boolean;
  disabled?: boolean;
  onClick: () => void;
};

export const Chip = ({
  label,
  selected,
  disabled,
  onClick,
}: Readonly<ChipProps>) => {
  return (
    <MuiChip
      label={label}
      disabled={disabled}
      onClick={onClick}
      aria-pressed={selected}
      color={selected ? 'primary' : 'default'}
      variant={selected ? 'filled' : 'outlined'}
    />
  );
};
