import { useState } from 'react';
import { Link } from 'react-router-dom';
import { articlesByLang } from '../data/articles';
import { useLanguage } from '../hooks/useLanguage';

const JOURNAL_CATEGORY_KEYS = [
  'all',
  'sport-car',
  'suv-sedan',
  'motorcycle',
  'tips',
];

function ArticlesPage() {
  const { lang, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const articles = articlesByLang[lang] || articlesByLang.id;
  const filteredArticles =
    selectedCategory === 'all'
      ? articles
      : articles.filter((article) => article.categoryKey === selectedCategory);

  const featuredArticle = filteredArticles[0];
  const remainingArticles = filteredArticles.slice(1);

  return (
    <main className="max-w-[1200px] mx-auto px-6 py-10">
      <header className="pb-8 mb-8 border-b border-[#222423]/10 dark:border-white/10">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-[#9E7B56] dark:text-[#C49B6E] mb-2">
          {t.journal.eyebrow}
        </p>
        <h1 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#222423] dark:text-[#F2F2EE] mb-3">
          {t.journal.pageTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#222423]/70 dark:text-[#C8C7C0] max-w-2xl leading-relaxed">
          {t.journal.pageSubtitle}
        </p>

        <div
          className="flex flex-wrap gap-2 mt-6"
          role="group"
          aria-label="Article category filters"
        >
          {JOURNAL_CATEGORY_KEYS.map((categoryKey) => {
            const isActive = selectedCategory === categoryKey;
            return (
              <button
                key={categoryKey}
                type="button"
                onClick={() => setSelectedCategory(categoryKey)}
                className={`editorial-border px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#4A5240] dark:bg-[#5D6750] text-[#F2F2EE]'
                    : 'bg-[#E5E4DE]/60 dark:bg-[#1E201D] text-[#222423] dark:text-[#E5E4DE] hover:bg-[#E5E4DE] dark:hover:bg-[#2a2d28]'
                }`}
              >
                {t.hero.categories[categoryKey]}
              </button>
            );
          })}
        </div>
      </header>

      {featuredArticle && (
        <article className="editorial-border rounded-2xl bg-[#E5E4DE]/50 dark:bg-[#1E201D] overflow-hidden mb-10">
          <Link
            to={`/articles/${featuredArticle.slug}`}
            className="grid grid-cols-1 lg:grid-cols-12 items-stretch group"
          >
            <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[340px] bg-[#E5E4DE] dark:bg-[#141513] overflow-hidden">
              <img
                src={featuredArticle.coverImage}
                alt={featuredArticle.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>

            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-5">
              <div>
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[#9E7B56] dark:text-[#C49B6E] mb-3">
                  {featuredArticle.category} • {featuredArticle.readingTime}
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#222423] dark:text-[#F2F2EE] leading-tight mb-3 group-hover:text-[#4A5240] dark:group-hover:text-[#C49B6E] transition-colors">
                  {featuredArticle.title}
                </h2>
                <p className="text-sm text-[#222423]/75 dark:text-[#C8C7C0] leading-relaxed line-clamp-3">
                  {featuredArticle.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#222423]/8 dark:border-white/10 text-xs">
                <span className="text-[#222423]/60 dark:text-[#A8A7A0]">
                  {featuredArticle.date}
                </span>
                <span className="font-semibold text-[#4A5240] dark:text-[#C49B6E] group-hover:text-[#9E7B56] dark:group-hover:text-[#F2F2EE] transition-colors">
                  {t.journal.readMore}
                </span>
              </div>
            </div>
          </Link>
        </article>
      )}

      {remainingArticles.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {remainingArticles.map((article) => (
            <article
              key={article.id}
              className="editorial-border rounded-2xl bg-[#E5E4DE]/45 dark:bg-[#1E201D] overflow-hidden flex flex-col group"
            >
              <Link
                to={`/articles/${article.slug}`}
                className="flex flex-col flex-1"
              >
                <div className="aspect-[16/10] bg-[#E5E4DE] dark:bg-[#141513] overflow-hidden">
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>

                <div className="p-5 flex flex-col flex-1 gap-2.5">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.15em] text-[#9E7B56] dark:text-[#C49B6E]">
                    {article.category} • {article.readingTime}
                  </p>
                  <h3 className="font-editorial text-xl font-semibold text-[#222423] dark:text-[#F2F2EE] leading-snug group-hover:text-[#4A5240] dark:group-hover:text-[#C49B6E] transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-xs text-[#222423]/70 dark:text-[#C8C7C0] leading-relaxed line-clamp-2">
                    {article.excerpt}
                  </p>

                  <div className="mt-auto pt-3 border-t border-[#222423]/8 dark:border-white/10 flex items-center justify-between text-xs">
                    <span className="text-[#222423]/55 dark:text-[#A8A7A0]">
                      {article.date}
                    </span>
                    <span className="font-semibold text-[#4A5240] dark:text-[#C49B6E]">
                      {t.journal.readMore}
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

export default ArticlesPage;
