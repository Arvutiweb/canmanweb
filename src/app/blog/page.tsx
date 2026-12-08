import { Metadata } from 'next';
import { getBlogMetadata } from '@/data/blog';
import BlogClient from './BlogClient';

export const metadata: Metadata = getBlogMetadata('et');

export default function BlogPage() {
  return <BlogClient />;
}
