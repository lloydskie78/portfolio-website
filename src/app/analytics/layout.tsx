import type { Metadata } from 'next';
import { Public_Sans } from 'next/font/google';
import './analytics.css';

const publicSans = Public_Sans({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Visitors',
  robots: { index: false, follow: false },
};

export default function AnalyticsLayout({ children }: { children: React.ReactNode }) {
  return <div className={`an ${publicSans.className}`}>{children}</div>;
}
