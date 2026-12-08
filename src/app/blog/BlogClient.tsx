'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useThemePalette } from '@/context/ThemePaletteContext';
import { BLOG_POSTS } from '@/data/blog';

export default function BlogClient() {
  const { lang } = useLanguage();
  const { palette } = useThemePalette();
  const posts = BLOG_POSTS;

  const local = (et: string, en: string) => lang === 'en' ? en : et;

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf8f2] text-stone-800 selection:bg-[#d99b26] selection:text-white">
      <section className="py-16 bg-[#fbf8f2] border-b border-[#87682f]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold text-[#5c4720] tracking-widest uppercase bg-[#fbf8f2] px-3 py-1 rounded-full border border-[#d99b26]/30">
              {local('IT BLOGI', 'IT BLOG')}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 mt-3">
              {local('IT uudised, juhised ja tehnika arutelud', 'IT News, Guides, and Tech Discussions')}
            </h1>
            <p className="text-sm text-stone-600 mt-2">
              {local('Praktikalisi artikleid koduserverite, Linuxi serverite, arvutihardware ja IT-uudiste kohta.', 'Practical articles on home servers, Linux servers, computer hardware, and IT news.')}
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-[#5c4720] text-white text-sm font-bold rounded-lg hover:bg-[#382b12] transition-colors"
            >
              <span>←</span>
              {local('Tagasi peamenüüsse', 'Back to Main Menu')}
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group bg-white rounded-2xl border border-stone-200 p-6 hover:shadow-lg hover:border-[#d99b26] transition-all flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-[#d99b26]/15 text-[#5c4720] flex items-center justify-center mb-4 group-hover:bg-[#5c4720] group-hover:text-white transition-colors">
                  {post.category === 'koduserver' && <span className="w-6 h-6">🖥️</span>}
                  {post.category === 'server' && <span className="w-6 h-6">🐧</span>}
                  {post.category === 'arvutid' && <span className="w-6 h-6">💻</span>}
                  {post.category === 'riistvara' && <span className="w-6 h-6">⚙️</span>}
                  {post.category === 'lisaseadmed' && <span className="w-6 h-6">🔊</span>}
                  {post.category === 'nipid' && <span className="w-6 h-6">💡</span>}
                  {post.category === 'it-uudised' && <span className="w-6 h-6">📰</span>}
                  {post.category === 'windows-uuendused' && <span className="w-6 h-6">🔄</span>}
                  {post.category === 'windows-parandus' && <span className="w-6 h-6">🛠️</span>}
                </div>
                <span className="text-[10px] font-bold text-[#d99b26] uppercase tracking-wider mb-2 block">
                  {lang === 'et' ? post.categoryEt : post.categoryEn}
                </span>
                <h3 className="font-bold text-lg text-stone-900 mb-2">
                  {lang === 'et' ? post.title.et : post.title.en}
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed mb-4 flex-1">
                  {lang === 'et' ? post.excerpt.et : post.excerpt.en}
                </p>
                <div className="mt-auto pt-4 border-t border-stone-100 flex items-center justify-between text-xs">
                  <span className="text-stone-500">{post.date}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="font-bold text-[#5c4720] hover:underline flex items-center gap-1"
                  >
                    {local('Loe edasi →', 'Read more →')}
                    <span className="w-3 h-3">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
