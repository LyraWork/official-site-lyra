import type { Metadata } from 'next';
import StaticV6Page from '@/components/static-v6-page';
import { createPageMetadata } from '@/utils/seo';
import '@/styles/v6-legal.css';

export const metadata: Metadata = createPageMetadata({
  title: 'Privacy Policy - Lyra',
  openGraphTitle: 'Privacy Policy',
  description:
    'How Lyra collects, uses, stores, and protects personal information.',
  path: '/privacy-policy',
});

/** Renders the approved v6 privacy policy as a standard exported HTML page. */
export default function PrivacyPolicyPage() {
  return (
    <StaticV6Page
      fileName="privacy-policy.html"
      scriptIdPrefix="privacy-policy-v6"
    />
  );
}
