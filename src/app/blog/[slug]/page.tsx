import { getBlogPostBySlug, getBlogMetadata, BLOG_POSTS } from '@/data/blog';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

export function generateStaticParams() {
  const slugs = getAllBlogSlugs();
  return slugs.map((slug: string) => ({ slug }));
}

function getAllBlogSlugs(): string[] {
  return BLOG_POSTS.map((post) => post.slug);
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const lang: 'et' | 'en' = 'et';
  const post = getBlogPostBySlug(params.slug);

  if (!post) return notFound();

  const local = (et: string, en: string) => et;

  const metadata: Metadata = getBlogMetadata(lang, params.slug);

  return (
    <article className="min-h-screen flex flex-col bg-[#fbf8f2] text-stone-800 selection:bg-[#d99b26] selection:text-white">
      <section className="relative bg-gradient-to-b from-[#382b12] via-[#523f1a] to-[#6F5627] text-[#F2D6C5] py-12 lg:py-20 rounded-b-[36px] sm:rounded-b-[48px] lg:rounded-b-[56px]">
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="blog-circuit" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#d99b26" strokeWidth="0.5" />
                <circle cx="0" cy="0" r="1.5" fill="#d99b26" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#blog-circuit)" />
          </svg>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[10px] font-bold text-[#d99b26] uppercase tracking-wider bg-[#d99b26]/20 px-2.5 py-0.5 rounded-full border border-[#d99b26]/40">
              {lang === 'et' ? post.categoryEt : post.categoryEn}
            </span>
            <time className="text-xs text-[#F2D6C5]/70">{post.date}</time>
            <span className="text-xs text-[#F2D6C5]/70">• {post.readTime}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-[40px] font-bold tracking-tight leading-snug text-[#F2D6C5] mb-4">
            {lang === 'et' ? post.title.et : post.title.en}
          </h1>
          <p className="text-base sm:text-lg text-[#F2D6C5]/90 leading-relaxed">
            {lang === 'et' ? post.excerpt.et : post.excerpt.en}
          </p>
          <div className="mt-6 flex items-center gap-4 text-xs text-[#F2D6C5]/80">
            <span className="flex items-center gap-1">
              <span className="w-5 h-5 rounded-full bg-[#d99b26] flex items-center justify-center text-[10px] text-stone-950 font-bold">
                CT
              </span>
              <span>{post.author}</span>
            </span>
            <div className="flex items-center gap-1 text-[10px] text-[#F2D6C5]/60">
              {post.tags.map((tag) => (
                <span key={tag} className="px-2 py-0.5 rounded bg-[#F2D6C5]/10 text-[#d99b26] font-medium border border-[#d99b26]/30">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-stone max-w-none">
          <div
            dangerouslySetInnerHTML={{
              __html: lang === 'et' ? post.content.et : post.content.en,
            }}
          />
        </div>

        <div className="mt-12 pt-8 border-t border-stone-200">
          <LinkBack />
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#5c4720] text-white text-sm font-bold rounded-lg hover:bg-[#382b12] transition-colors mb-4"
          >
            <span>←</span>
            {local('Tagasi peamenüüsse', 'Back to Main Menu')}
          </Link>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {getRelatedPosts(post.category).map((related) => (
              <article
                key={related.slug}
                className="bg-white border border-stone-200 rounded-2xl p-5 hover:shadow-md transition-colors"
              >
                <h4 className="font-bold text-base text-stone-900 mb-2">
                  {lang === 'et' ? related.title.et : related.title.en}
                </h4>
                <p className="text-xs text-stone-600">
                  {lang === 'et' ? related.excerpt.et : related.excerpt.en}
                </p>
                <a
                  href={`/blog/${related.slug}`}
                  className="mt-3 inline-block text-xs font-bold text-[#5c4720] hover:underline"
                >
                  {local('Loe edasi →', 'Read more →')}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}

function LinkBack() {
  const local = (et: string, en: string) => et;
  return (
    <a
      href="/blog"
      className="inline-flex items-center gap-2 text-xs font-bold text-[#5c4720] hover:underline mb-4"
    >
      <span>←</span>
      {local('Tagasi blogisse', 'Back to blog')}
    </a>
  );
}

function getRelatedPosts(category: string) {
  return BLOG_POSTS.filter((p) => p.category === category).slice(0, 2);
}