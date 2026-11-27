import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { articlesByLang } from '../data/articles';
import { useLanguage } from '../hooks/useLanguage';

function ArticleDetailPage({ products = [] }) {
  const { slug } = useParams();
  const { lang, t, formatPrice } = useLanguage();
  const [scrollProgress, setScrollProgress] = useState(0);

  const articles = articlesByLang[lang] || articlesByLang.id;
  const currentIndex = articles.findIndex((a) => a.slug === slug);
  const article = currentIndex >= 0 ? articles[currentIndex] : null;
  const prevArticle = currentIndex > 0 ? articles[currentIndex - 1] : null;
  const nextArticle =
    currentIndex >= 0 && currentIndex < articles.length - 1
      ? articles[currentIndex + 1]
      : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const progress = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
      setScrollProgress(progress);
    }

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [slug]);

  if (!article) {
    return (
      <main className="max-w-[1200px] mx-auto px-6 py-14">
        <div className="editorial-border rounded-2xl bg-[#E5E4DE]/60 dark:bg-[#1E201D] p-12 text-center">
          <h1 className="font-editorial text-3xl font-semibold text-[#222423] dark:text-[#F2F2EE] mb-2">
            {t.journal.notFoundTitle}
          </h1>
          <p className="text-sm text-[#222423]/70 dark:text-[#C8C7C0] mb-6">
            {t.journal.notFoundDesc}
          </p>
          <Link
            to="/articles"
            className="inline-flex items-center px-5 py-2.5 rounded-md bg-[#4A5240] hover:bg-[#3A4132] dark:bg-[#5D6750] dark:hover:bg-[#6A755B] text-[#F2F2EE] text-sm font-medium transition-colors"
          >
            {t.journal.backToJournal}
          </Link>
        </div>
      </main>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === article.productCategory)
    .slice(0, 2);

  return (
    <>
      <div
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-transparent pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-[#9E7B56] dark:bg-[#C49B6E] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <main className="max-w-[1200px] mx-auto px-6 py-10">
        <header className="max-w-3xl mx-auto mb-8">
          <Link
            to="/articles"
            className="inline-flex items-center text-sm font-medium text-[#222423]/75 dark:text-[#C8C7C0] hover:text-[#4A5240] dark:hover:text-[#C49B6E] transition-colors mb-6"
          >
            {t.journal.backToJournal}
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-[#9E7B56]/15 dark:bg-[#C49B6E]/20 border border-[#9E7B56]/30 dark:border-[#C49B6E]/35 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[#9E7B56] dark:text-[#C49B6E]">
              {article.category}
            </span>
            <span className="text-xs font-medium tracking-wider uppercase text-[#222423]/60 dark:text-[#A8A7A0]">
              {article.readingTime}
            </span>
          </div>

          <h1 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#222423] dark:text-[#F2F2EE] leading-[1.12] mb-5">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#222423]/65 dark:text-[#A8A7A0] pb-6 border-b border-[#222423]/10 dark:border-white/10">
            <span className="font-semibold text-[#222423] dark:text-[#F2F2EE]">
              {article.author}
            </span>
            <span aria-hidden="true">•</span>
            <span>{article.date}</span>
          </div>
        </header>

        <div className="max-w-4xl mx-auto mb-10">
          <div className="editorial-border aspect-[16/9] rounded-2xl bg-[#E5E4DE] dark:bg-[#1E201D] overflow-hidden">
            <img
              src={article.coverImage}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <article className="max-w-2xl mx-auto">
          {article.sections.map((section, sectionIdx) => (
            <section key={section.heading} className="mb-8">
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#222423] dark:text-[#F2F2EE] mb-4">
                {section.heading}
              </h2>

              {section.paragraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className={`leading-relaxed text-lg text-[#222423]/90 dark:text-[#E5E4DE]/90 mb-5 ${
                    sectionIdx === 0 && pIdx === 0 ? 'editorial-dropcap' : ''
                  }`}
                >
                  {paragraph}
                </p>
              ))}

              {sectionIdx === 0 && article.pullQuote && (
                <blockquote className="my-8 border-l-2 border-[#9E7B56] dark:border-[#C49B6E] pl-5 font-editorial text-2xl italic text-[#222423] dark:text-[#F2F2EE] leading-snug">
                  “{article.pullQuote}”
                </blockquote>
              )}
            </section>
          ))}

          {relatedProducts.length > 0 && (
            <section className="mt-12 pt-8 border-t border-[#222423]/10 dark:border-white/10">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#9E7B56] dark:text-[#C49B6E] mb-4">
                {t.journal.relatedProductsTitle}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedProducts.map((product) => (
                  <div
                    key={product.id}
                    className="editorial-border rounded-xl bg-[#E5E4DE]/60 dark:bg-[#1E201D] p-3.5 flex items-center gap-3.5"
                  >
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="editorial-border w-20 h-14 rounded-lg object-cover object-center bg-[#F2F2EE] dark:bg-[#141513] shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#222423] dark:text-[#F2F2EE] truncate">
                        {product.title}
                      </p>
                      <p className="text-xs text-[#222423]/65 dark:text-[#C8C7C0] mb-1.5">
                        {formatPrice(product.price)}
                      </p>
                      <Link
                        to={`/product/${product.id}`}
                        className="text-xs font-semibold text-[#4A5240] dark:text-[#C49B6E] hover:text-[#9E7B56] dark:hover:text-[#F2F2EE] transition-colors"
                      >
                        {t.journal.viewProduct} →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <nav
            className="mt-12 pt-8 border-t border-[#222423]/10 dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-4"
            aria-label="Navigasi artikel"
          >
            {prevArticle ? (
              <Link
                to={`/articles/${prevArticle.slug}`}
                className="editorial-border rounded-xl bg-[#E5E4DE]/45 dark:bg-[#1E201D] hover:bg-[#E5E4DE]/80 dark:hover:bg-[#2a2d28] p-4 transition-colors"
              >
                <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#9E7B56] dark:text-[#C49B6E] mb-1">
                  {t.journal.prevArticle}
                </span>
                <span className="font-editorial text-lg font-semibold text-[#222423] dark:text-[#F2F2EE] line-clamp-1">
                  {prevArticle.title}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextArticle && (
              <Link
                to={`/articles/${nextArticle.slug}`}
                className="editorial-border rounded-xl bg-[#E5E4DE]/45 dark:bg-[#1E201D] hover:bg-[#E5E4DE]/80 dark:hover:bg-[#2a2d28] p-4 text-left sm:text-right transition-colors"
              >
                <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-[#9E7B56] dark:text-[#C49B6E] mb-1">
                  {t.journal.nextArticle}
                </span>
                <span className="font-editorial text-lg font-semibold text-[#222423] dark:text-[#F2F2EE] line-clamp-1">
                  {nextArticle.title}
                </span>
              </Link>
            )}
          </nav>
        </article>
      </main>
    </>
  );
}

export default ArticleDetailPage;
