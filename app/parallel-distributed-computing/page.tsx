import BookDetailPage, { generateMetadata as baseGenerateMetadata } from '../textbooks/[slug]/page';
import { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
  return baseGenerateMetadata({
    params: Promise.resolve({ slug: 'parallel-distributed-computing' }),
  });
}

export default async function ParallelDistributedComputingPage() {
  return <BookDetailPage params={Promise.resolve({ slug: 'parallel-distributed-computing' })} />;
}

