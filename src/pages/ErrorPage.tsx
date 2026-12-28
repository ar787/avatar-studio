import LoadErrorState from '@/components/LoadErrorState';

export default function ErrorPage() {
  return (
    <LoadErrorState
      title="Can't open this page"
      onRetry={() => window.location.reload()}
    />
  );
}
