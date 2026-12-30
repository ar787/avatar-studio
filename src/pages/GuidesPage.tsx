import GuideLinks from '@/components/GuideLinks';
import { PageHeader } from '@/components/PageHeader';

export default function GuidesPage() {
  return (
    <>
      <PageHeader
        title="Guides"
        subtitle="Picture sizes, file types and steps for each platform"
      />
      <GuideLinks />
    </>
  );
}
