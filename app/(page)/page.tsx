import type { Metadata } from 'next';
import SecurityLeaders from '@/components/security-leaders';
import StaticV6Page from '@/components/static-v6-page';
import { createPageMetadata } from '@/utils/seo';
import '@/styles/v6-home.css';

export const metadata: Metadata = createPageMetadata({
  title: 'Secure Communications & Collaboration Platform | Lyra',
  description:
    'Secure communications and collaboration platform for governments & enterprises — private deployment, data sovereignty, encryption, and AI work intelligence.',
  twitterDescription:
    'Private deployment, data sovereignty, encryption, and AI work intelligence for governments and enterprises.',
  path: '/',
});

/** Renders the approved v6 homepage through the shared hydration-safe adapter. */
export default function Page() {
  return (
    <>
      <StaticV6Page fileName="index.html" scriptIdPrefix="home-v6" />
      <SecurityLeaders />
    </>
  );
}
