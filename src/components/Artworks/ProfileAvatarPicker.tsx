import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

import AvatarImage from '@/components/AvatarImage';

type ProfileAvatarPickerProps = {
  title: string;
  urls: string[];
  selectedUrl: string;
  onSelect: (url: string) => void;
};

export default function ProfileAvatarPicker({
  title,
  urls,
  selectedUrl,
  onSelect,
}: Readonly<ProfileAvatarPickerProps>) {
  return (
    <Box component="section">
      <Typography variant="subtitle2" component="h2">
        {title}
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(48px, 1fr))',
          gap: 1.25,
          mt: 1.25,
        }}
      >
        {urls.map((url, index) => {
          const isSelected = url === selectedUrl;
          return (
            <ButtonBase
              key={url}
              aria-label={`Avatar ${index + 1}`}
              aria-pressed={isSelected}
              onClick={() => onSelect(url)}
              sx={{
                borderRadius: '12px',
                overflow: 'hidden',
                outline: '3px solid',
                outlineColor: isSelected ? 'primary.main' : 'transparent',
                '&.Mui-focusVisible': { opacity: 0.75 },
              }}
            >
              <AvatarImage src={url} alt="" />
            </ButtonBase>
          );
        })}
      </Box>
    </Box>
  );
}
