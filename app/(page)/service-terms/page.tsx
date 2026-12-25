import type { Metadata } from 'next';
import StaticV6Page from '@/components/static-v6-page';
import { createPageMetadata } from '@/utils/seo';
import '@/styles/v6-legal.css';

export const metadata: Metadata = createPageMetadata({
  title: 'Service Terms - Lyra',
  openGraphTitle: 'Service Terms',
  description:
    'The terms governing use of the Lyra platform and related services.',
  path: '/service-terms',
});

/** Renders the approved v6 service terms as a standard exported HTML page. */
export default function ServiceTermsPage() {
  return (
    <StaticV6Page
      fileName="service-terms.html"
      scriptIdPrefix="service-terms-v6"
    />
  );
}
