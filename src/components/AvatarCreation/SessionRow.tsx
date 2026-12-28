import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

import AvatarImage from '@/components/AvatarImage';
import type { SessionAvatar } from '@/hooks/queries/avatars';

type SessionRowProps = {
  avatars: SessionAvatar[];
  selectedUrl?: string;
  onSelect: (url: string) => void;
};

/** The avatars of this session, to compare them. */
export default function SessionRow({
  avatars,
  selectedUrl,
  onSelect,
}: Readonly<SessionRowProps>) {
  return (
    <Box>
      <Typography variant="caption" color="text.secondary">
        This session
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
        {avatars.map(({ url }, index) => {
          const isSelected = url === selectedUrl;
          return (
            <ButtonBase
              key={url}
              aria-label={`Attempt ${index + 1}`}
              aria-pressed={isSelected}
              onClick={() => onSelect(url)}
              sx={{
                width: 64,
                borderRadius: '12px',
                overflow: 'hidden',
                outline: '2px solid',
                outlineColor: isSelected ? 'primary.main' : 'transparent',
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
