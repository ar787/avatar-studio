import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import WarningIcon from '@mui/icons-material/WarningAmberRounded';

import TextField from '@ui/components/TextField';

type DescriptionFieldProps = {
  value: string;
  maxLength: number;
  isBlocked: boolean;
  onChange: (value: string) => void;
};

/** The text field for the description, with a counter and the warning. */
export default function DescriptionField({
  value,
  maxLength,
  isBlocked,
  onChange,
}: Readonly<DescriptionFieldProps>) {
  const isTooLong = value.length > maxLength;

  return (
    <Stack spacing={1}>
      <Box sx={{ position: 'relative' }}>
        <TextField
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="A werewolf in a red coat under a full moon, glowing yellow eyes, misty forest"
          error={isTooLong || isBlocked}
          fullWidth
          multiline
          minRows={3}
          maxRows={8}
          slotProps={{ htmlInput: { 'aria-label': 'Describe your avatar' } }}
          // The free space at the bottom is for the counter.
          sx={{ '& .MuiInputBase-multiline': { pb: '30px' } }}
        />
        <Typography
          variant="caption"
          aria-hidden
          sx={{
            position: 'absolute',
            right: 14,
            bottom: 8,
            fontSize: 12,
            fontVariantNumeric: 'tabular-nums',
            color: isTooLong ? 'warning.main' : 'text.secondary',
          }}
        >
          {value.length}/{maxLength}
        </Typography>
      </Box>

      {isBlocked && (
        <Stack
          direction="row"
          spacing={1}
          role="alert"
          sx={{ color: 'warning.main' }}
        >
          <WarningIcon sx={{ fontSize: 20 }} />
          <Typography variant="body2">
            We can't make that one. Avatars can't show real people, famous
            characters or graphic content.
          </Typography>
        </Stack>
      )}
    </Stack>
  );
}
