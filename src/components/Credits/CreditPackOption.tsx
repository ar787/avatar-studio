import Box from '@mui/material/Box';
import Radio from '@mui/material/Radio';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';

import type { CreditPack } from '@/types/credits';

type CreditPackOptionProps = {
  pack: CreditPack;
  artworkPrice?: number;
  selected: boolean;
  disabled: boolean;
  onSelect: () => void;
};

export default function CreditPackOption({
  pack,
  artworkPrice,
  selected,
  disabled,
  onSelect,
}: Readonly<CreditPackOptionProps>) {
  return (
    <Box
      component="label"
      sx={(theme) => ({
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        p: 2,
        pl: 1,
        borderRadius: '16px',
        border: '2px solid',
        borderColor: selected ? 'primary.light' : 'surface.border',
        backgroundColor: selected
          ? alpha(theme.palette.primary.main, 0.18)
          : 'surface.background',
        cursor: disabled ? 'default' : 'pointer',
        '&:has(:focus-visible)': {
          outline: `2px solid ${theme.palette.primary.light}`,
          outlineOffset: 2,
        },
      })}
    >
      <Radio
        name="credit-pack"
        value={pack.id}
        checked={selected}
        disabled={disabled}
        onChange={onSelect}
        sx={{ '&.Mui-checked': { color: 'primary.light' } }}
      />
      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            columnGap: 1,
          }}
        >
          <Typography variant="subtitle1" component="span">
            {pack.credits} credits
          </Typography>
          {pack.label && (
            <Box
              component="span"
              sx={{
                px: 1,
                py: '2px',
                borderRadius: 999,
                fontSize: 12,
                fontWeight: 600,
                color: selected ? 'primary.contrastText' : 'primary.light',
                backgroundColor: selected ? 'primary.main' : 'surface.fill',
              }}
            >
              {pack.label}
            </Box>
          )}
        </Box>
        <Typography variant="body2" component="span" color="text.secondary">
          {usesOf(pack.credits, artworkPrice)}
        </Typography>
      </Box>
      <Typography
        variant="subtitle1"
        component="span"
        sx={{ fontVariantNumeric: 'tabular-nums' }}
      >
        {pack.price}
      </Typography>
    </Box>
  );
}

const usesOf = (credits: number, artworkPrice?: number) => {
  const avatars = `${credits} avatars`;
  if (!artworkPrice) return avatars;
  return `${avatars} or ${Math.floor(credits / artworkPrice)} artworks`;
};
