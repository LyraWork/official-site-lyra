import type { Metadata } from 'next';

export const SITE_URL = 'https://www.lyrawork.com';
export const SITE_NAME = 'Lyra';
export const ASSET_BASE = '/lyra-v6.0.6/lyrawork-homepage-v6-assets';
export const OG_IMAGE_URL = `${SITE_URL}${ASSET_BASE}/brand/og-image.jpg`;
export const APPLE_TOUCH_ICON_URL = `${SITE_URL}${ASSET_BASE}/brand/apple-touch-icon.png`;

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  openGraphTitle?: string;
  twitterDescription?: string;
}

/** Builds consistent canonical, OpenGraph, and Twitter metadata for each route. */
export function createPageMetadata({
  title,
  description,
  path,
  openGraphTitle = title,
  twitterDescription = description,
}: PageMetadataOptions): Metadata {
  const url = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      title: openGraphTitle,
      description,
      url,
      images: [
        {
          url: OG_IMAGE_URL,
          width: 1200,
          height: 630,
          alt: 'Lyra — secure communications and collaboration platform for governments and enterprises',
        },
      ],
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: openGraphTitle,
      description: twitterDescription,
      images: [OG_IMAGE_URL],
    },
  };
}
