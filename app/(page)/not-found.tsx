import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'not found',
  description: '404',
  keywords: ['404', 'not found'],
};

export default function NotFound() {
  return (
    <div>
      <h2>Not Found Could not find requested resource</h2>
      <Link href="/">Return Home</Link>
    </div>
  );
}
