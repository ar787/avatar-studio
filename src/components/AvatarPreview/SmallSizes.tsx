import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import AvatarImage from '@/components/AvatarImage';

type SmallSizesProps = {
  imageUrl: string;
  sizes: number[];
  borderRadius: string;
};

export default function SmallSizes({
  imageUrl,
  sizes,
  borderRadius,
}: Readonly<SmallSizesProps>) {
  return (
    <Box
      aria-hidden
      sx={{
        py: 1.5,
        borderRadius: '16px',
        backgroundColor: 'surface.elevated',
      }}
    >
      <Typography variant="caption" color="text.secondary" sx={{ px: 1.5 }}>
        Small sizes in pixels: does it still read?
      </Typography>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: 0.75,
          mt: 1,
          px: 1.5,
          overflowX: 'auto',
          scrollbarWidth: 'none',
        }}
      >
        {sizes.map((size) => (
          <Stack
            key={size}
            spacing={0.5}
            sx={{ flexShrink: 0, alignItems: 'center' }}
          >
            <AvatarImage
              src={imageUrl}
              alt=""
              sx={{ width: size, borderRadius }}
            />
            <Typography sx={{ fontSize: 11, color: 'text.secondary' }}>
              {size}
            </Typography>
          </Stack>
        ))}
      </Box>
    </Box>
  );
}
