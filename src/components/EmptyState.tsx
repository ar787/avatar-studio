import type { ReactNode } from 'react';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

type EmptyStateProps = {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
};

export default function EmptyState({
  icon,
  title,
  description,
  action,
}: Readonly<EmptyStateProps>) {
  return (
    <Stack
      alignItems="center"
      justifyContent="center"
      spacing={0.75}
      sx={{ minHeight: 280, textAlign: 'center' }}
    >
      {icon}
      <Typography variant="subtitle1" component="p">
        {title}
      </Typography>
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ maxWidth: 480, textWrap: 'balance' }}
      >
        {description}
      </Typography>
      {action && <div style={{ paddingTop: 12 }}>{action}</div>}
    </Stack>
  );
}
