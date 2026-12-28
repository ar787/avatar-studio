import WarningIcon from '@mui/icons-material/WarningAmberRounded';

import EmptyState from '@/components/EmptyState';
import Button from '@ui/components/Button';

type LoadErrorStateProps = {
  title: string;
  onRetry: () => void;
};

export default function LoadErrorState({
  title,
  onRetry,
}: Readonly<LoadErrorStateProps>) {
  return (
    <EmptyState
      icon={<WarningIcon color="warning" sx={{ fontSize: 40 }} />}
      title={title}
      description="Check your connection and try again."
      action={
        <Button variant="outlined" onClick={onRetry}>
          Retry
        </Button>
      }
    />
  );
}
