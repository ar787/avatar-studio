import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import WarningIcon from '@mui/icons-material/WarningAmberRounded';

import TextField from '@ui/components/TextField';

const MIN_ROWS = 3;

type DescriptionFieldProps = {
  label: string;
  placeholder: string;
  value: string;
  maxLength: number;
  blockedMessage?: string;
  onChange: (value: string) => void;
};

export default function DescriptionField({
  label,
  placeholder,
  value,
  maxLength,
  blockedMessage,
  onChange,
}: Readonly<DescriptionFieldProps>) {
  const isTooLong = value.length > maxLength;

  return (
    <Stack spacing={1}>
      <Box sx={{ position: 'relative' }}>
        <TextField
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          error={isTooLong || blockedMessage !== undefined}
          fullWidth
          multiline
          minRows={MIN_ROWS}
          maxRows={8}
          slotProps={{ htmlInput: { 'aria-label': label } }}
          sx={{
            '& .MuiInputBase-multiline': { pb: '30px' },
            '& textarea:not([aria-hidden])': {
              minHeight: `calc(${MIN_ROWS} * 1.4375em)`,
            },
          }}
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

      {blockedMessage && (
        <Stack
          direction="row"
          spacing={1}
          role="alert"
          sx={{ color: 'warning.main' }}
        >
          <WarningIcon sx={{ fontSize: 20 }} />
          <Typography variant="body2">{blockedMessage}</Typography>
        </Stack>
      )}
    </Stack>
  );
}
