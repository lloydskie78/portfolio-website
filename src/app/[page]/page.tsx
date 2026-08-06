import { notFound } from 'next/navigation';
import PortfolioApp from '@/components/PortfolioApp';

const pages = ['gear', 'resources', 'consulting', 'projects', 'experience', 'stack'] as const;

export function generateStaticParams() {
  return pages.map((page) => ({ page }));
}

export default async function Page({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  if (!pages.includes(page as (typeof pages)[number])) notFound();
  return <PortfolioApp page={page as (typeof pages)[number]} />;
}
