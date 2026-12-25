import type { Metadata, Viewport } from 'next';
import {
  APPLE_TOUCH_ICON_URL,
  ASSET_BASE,
  SITE_NAME,
  SITE_URL,
} from '@/utils/seo';
import '@/public/theme/global.css';
import '@/styles/v6-base.css';

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: 'Secure Communications & Collaboration Platform | Lyra',
  description:
    'Secure communications and collaboration platform for governments & enterprises — private deployment, data sovereignty, encryption, and AI work intelligence.',
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
  },
  icons: {
    icon: [
      {
        url: `${ASSET_BASE}/brand/favicon-32.png`,
        sizes: '32x32',
      },
      {
        url: `${ASSET_BASE}/brand/favicon.svg`,
        type: 'image/svg+xml',
      },
    ],
    apple: `${ASSET_BASE}/brand/apple-touch-icon.png`,
  },
  other: {
    'format-detection': 'telephone=no',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  minimumScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#0b1438',
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: APPLE_TOUCH_ICON_URL,
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      inLanguage: 'en',
      publisher: {
        '@id': `${SITE_URL}/#organization`,
      },
    },
    {
      '@type': 'SoftwareApplication',
      name: SITE_NAME,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web, iOS, Android',
      description:
        'Secure communications and collaboration platform with private deployment, data sovereignty, and AI work intelligence.',
      publisher: {
        '@id': `${SITE_URL}/#organization`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(JSON_LD),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
