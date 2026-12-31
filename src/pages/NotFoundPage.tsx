import SearchOffIcon from '@mui/icons-material/SearchOff';

import EmptyState from '@/components/EmptyState';
import { SITE_NAME } from '@/head/pageHead';
import Link from '@ui/components/Link';

export default function NotFoundPage() {
  return (
    <>
      <title>{`Page not found | ${SITE_NAME}`}</title>
      <EmptyState
        icon={<SearchOffIcon sx={{ fontSize: 44, color: 'text.secondary' }} />}
        title="We can't find this page"
        titleComponent="h1"
        description="The address is wrong, or the page is no longer here."
        action={<Link to="/">See all avatars</Link>}
      />
    </>
  );
}
