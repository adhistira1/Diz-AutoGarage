import { Link, useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { articlesByLang } from '../data/articles';
import { useLanguage } from '../hooks/useLanguage';

function HomePage({ products = [], isLoading = false, onAddToCart }) {
  const navigate = useNavigate();
  const { lang, t } = useLanguage();
  const articles = articlesByLang[lang] || articlesByLang.id;

  const bentoCategories = [
    {
      index: '01',
      label: t.hero.categories['sport-car'],
      category: 'sport-car',
      product: products.find((p) => p.category === 'sport-car'),
    },
    {
      index: '02',
      label: t.hero.categories['suv-sedan'],
      category: 'suv-sedan',
      product: products.find((p) => p.category === 'suv-sedan'),
    },
    {
      index: '03',
      label: t.hero.categories.motorcycle,
      category: 'motorcycle',
      product: products.find((p) => p.category === 'motorcycle'),
    },
  ];

  const featuredProducts = products.slice(0, 4);
  const featuredArticle = articles[0];
  const secondaryArticles = articles.slice(1, 3);

  function goToProducts(category = 'all') {
    navigate(category === 'all' ? '/products' : `/products?category=${category}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <main className="max-w-[1200px] mx-auto px-6 py-10 flex flex-col gap-12">
      {/* Bento-Inspired Editorial Hero */}
      <section className="editorial-border rounded-2xl bg-[#E5E4DE]/45 dark:bg-[#1E201D] px-7 py-10 sm:px-12 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex flex-col items-start justify-center py-2">
            <div className="flex items-center gap-3 mb-5">
              <span
                className="w-8 h-[1px] bg-[#9E7B56] dark:bg-[#C49B6E]"
                aria-hidden="true"
              />
              <p className="text-[0.72rem] font-semibold tracking-[0.2em] uppercase text-[#9E7B56] dark:text-[#C49B6E]">
                {t.hero.edition}
              </p>
            </div>

            <h1 className="font-editorial text-4xl sm:text-6xl font-semibold tracking-tight text-[#222423] dark:text-[#F2F2EE] leading-[1.04] mb-5">
              Diz AUTOGARAGE
            </h1>

            <p className="text-sm sm:text-base text-[#222423]/75 dark:text-[#C8C7C0] leading-relaxed mb-8 max-w-md">
              {t.hero.description}
            </p>

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => goToProducts('all')}
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#4A5240] hover:bg-[#3A4132] dark:bg-[#5D6750] dark:hover:bg-[#6A755B] hover:-translate-y-0.5 active:scale-[0.98] text-[#F2F2EE] text-sm font-medium transition-all duration-300 cursor-pointer"
              >
                <span>{t.hero.exploreCta}</span>
                <span
                  className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </button>

              <a
                href="#catatan-kurasi"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById('catatan-kurasi');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#222423]/80 dark:text-[#E5E4DE] hover:text-[#222423] dark:hover:text-white transition-colors"
              >
                <span>{t.hero.aboutCta}</span>
                <span
                  className="inline-block transition-transform duration-200 group-hover:translate-x-1 text-[#9E7B56] dark:text-[#C49B6E]"
                  aria-hidden="true"
                >
                  →
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            <div className="flex flex-col gap-4">
              {bentoCategories.slice(0, 2).map((tile) => (
                <button
                  key={tile.index}
                  type="button"
                  onClick={() => goToProducts(tile.category)}
                  className="group editorial-border text-left rounded-2xl bg-[#E5E4DE]/60 dark:bg-[#141513]/80 hover:bg-[#E5E4DE]/90 dark:hover:bg-[#2a2d28] p-3.5 flex items-center gap-4 hover:-translate-y-1 hover:scale-[1.01] transition-all duration-500 cursor-pointer"
                >
                  <div className="editorial-border w-28 h-20 rounded-xl bg-[#F2F2EE] dark:bg-[#1E201D] overflow-hidden shrink-0 flex items-center justify-center">
                    {tile.product ? (
                      <img
                        src={tile.product.thumbnail}
                        alt={tile.label}
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full shimmer" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <span className="block text-[0.7rem] font-semibold tracking-[0.18em] text-[#9E7B56] dark:text-[#C49B6E] mb-1">
                      {tile.index}
                    </span>
                    <p className="font-editorial text-xl font-semibold text-[#222423] dark:text-[#F2F2EE] leading-tight">
                      {tile.label}
                    </p>
                    <p className="text-xs text-[#222423]/60 dark:text-[#A8A7A0] mt-1 truncate">
                      {tile.product ? tile.product.title : t.hero.curatedPick}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {(() => {
              const furnitureTile = bentoCategories[2];
              return (
                <button
                  type="button"
                  onClick={() => goToProducts(furnitureTile.category)}
                  className="group editorial-border text-left rounded-2xl bg-[#E5E4DE]/60 dark:bg-[#141513]/80 hover:bg-[#E5E4DE]/90 dark:hover:bg-[#2a2d28] p-4 flex flex-col justify-between sm:mt-6 hover:-translate-y-1 hover:scale-[1.01] transition-all duration-500 cursor-pointer"
                >
                  <div className="editorial-border w-full aspect-[16/10] rounded-xl bg-[#F2F2EE] dark:bg-[#1E201D] overflow-hidden mb-4 flex items-center justify-center">
                    {furnitureTile.product ? (
                      <img
                        src={furnitureTile.product.thumbnail}
                        alt={furnitureTile.label}
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full shimmer" />
                    )}
                  </div>

                  <div className="flex items-end justify-between gap-2">
                    <div>
                      <span className="block text-[0.7rem] font-semibold tracking-[0.18em] text-[#9E7B56] dark:text-[#C49B6E] mb-1">
                        {furnitureTile.index}
                      </span>
                      <p className="font-editorial text-2xl font-semibold text-[#222423] dark:text-[#F2F2EE] leading-tight">
                        {furnitureTile.label}
                      </p>
                    </div>
                    <span
                      className="text-sm text-[#9E7B56] dark:text-[#C49B6E] transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </div>
                </button>
              );
            })()}
          </div>
        </div>
      </section>

      {/* Featured Highlights */}
      <section aria-labelledby="featured-heading">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#9E7B56] dark:text-[#C49B6E] mb-1">
              {t.hero.edition}
            </p>
            <h2
              id="featured-heading"
              className="font-editorial text-3xl font-semibold text-[#222423] dark:text-[#F2F2EE]"
            >
              {t.hero.featuredTitle}
            </h2>
            <p className="text-sm text-[#222423]/70 dark:text-[#C8C7C0] mt-1">
              {t.hero.featuredSubtitle}
            </p>
          </div>

          <Link
            to="/products"
            className="text-sm font-semibold text-[#4A5240] dark:text-[#C49B6E] hover:text-[#9E7B56] dark:hover:text-[#F2F2EE] transition-colors"
          >
            {t.hero.viewAllProducts}
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }, (_, index) => (
              <div
                key={index}
                className="hairline-border rounded-lg bg-[#E5E4DE] dark:bg-[#1E201D] overflow-hidden"
              >
                <div className="aspect-[4/3] w-full shimmer" />
                <div className="p-4 flex flex-col gap-2.5">
                  <div className="h-3 w-2/5 rounded shimmer" />
                  <div className="h-3.5 w-full rounded shimmer" />
                  <div className="h-9 rounded-md mt-1.5 shimmer" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </section>

      {/* Jurnal */}
      <section
        className="pt-10 border-t border-[#222423]/10 dark:border-white/10"
        aria-labelledby="journal-heading"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#9E7B56] dark:text-[#C49B6E] mb-1">
              {t.journal.eyebrow}
            </p>
            <h2
              id="journal-heading"
              className="font-editorial text-3xl font-semibold text-[#222423] dark:text-[#F2F2EE]"
            >
              {t.journal.homeHeading}
            </h2>
          </div>

          <Link
            to="/articles"
            className="text-sm font-semibold text-[#4A5240] dark:text-[#C49B6E] hover:text-[#9E7B56] dark:hover:text-[#F2F2EE] transition-colors"
          >
            {t.journal.readAll}
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {featuredArticle && (
            <article className="lg:col-span-7 group">
              <Link to={`/articles/${featuredArticle.slug}`} className="block">
                <div className="editorial-border aspect-[16/10] rounded-2xl bg-[#E5E4DE] dark:bg-[#1E201D] overflow-hidden mb-4">
                  <img
                    src={featuredArticle.coverImage}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                </div>

                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-[#9E7B56] dark:text-[#C49B6E] mb-2">
                  {featuredArticle.category.toUpperCase()} •{' '}
                  {featuredArticle.readingTime}
                </p>

                <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#222423] dark:text-[#F2F2EE] leading-tight mb-2 group-hover:text-[#4A5240] dark:group-hover:text-[#C49B6E] transition-colors">
                  {featuredArticle.title}
                </h3>

                <p className="text-sm text-[#222423]/75 dark:text-[#C8C7C0] leading-relaxed line-clamp-2 mb-3">
                  {featuredArticle.excerpt}
                </p>

                <span className="text-xs font-semibold text-[#4A5240] dark:text-[#C49B6E] group-hover:text-[#9E7B56] dark:group-hover:text-[#F2F2EE] transition-colors">
                  {t.journal.readMore}
                </span>
              </Link>
            </article>
          )}

          <div className="lg:col-span-5 divide-y divide-[#222423]/10 dark:divide-white/10">
            {secondaryArticles.map((article) => (
              <article key={article.id} className="py-5 first:pt-0 last:pb-0 group">
                <Link
                  to={`/articles/${article.slug}`}
                  className="flex items-start gap-4"
                >
                  <div className="editorial-border w-28 h-20 rounded-xl bg-[#E5E4DE] dark:bg-[#1E201D] overflow-hidden shrink-0">
                    <img
                      src={article.coverImage}
                      alt={article.title}
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-[#9E7B56] dark:text-[#C49B6E] mb-1">
                      {article.category}
                    </p>
                    <h3 className="font-editorial text-lg font-semibold text-[#222423] dark:text-[#F2F2EE] leading-snug mb-1.5 group-hover:text-[#4A5240] dark:group-hover:text-[#C49B6E] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-xs text-[#222423]/55 dark:text-[#A8A7A0]">
                      {article.date}
                    </p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Ethos 3-Column Strip */}
      <section
        id="catatan-kurasi"
        className="editorial-border rounded-2xl bg-[#E5E4DE]/55 dark:bg-[#1E201D] p-7 sm:p-10 scroll-mt-24"
      >
        <div className="pb-8 mb-8 border-b border-[#222423]/8 dark:border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#9E7B56] dark:text-[#C49B6E] mb-2">
              {t.hero.curationNoteEyebrow}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#222423] dark:text-[#F2F2EE] leading-tight">
              {t.hero.curationNoteTitle}
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm text-[#222423]/75 dark:text-[#C8C7C0] leading-relaxed">
            {t.hero.curationNoteBody}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0">
          {t.hero.ethos.map((item, idx) => (
            <div
              key={item.code}
              className={`md:px-6 first:md:pl-0 last:md:pr-0 ${
                idx > 0
                  ? 'md:border-l md:border-[#222423]/10 dark:md:border-white/10'
                  : ''
              }`}
            >
              <span className="block text-xs font-semibold tracking-[0.16em] text-[#9E7B56] dark:text-[#C49B6E] mb-2">
                {item.code}
              </span>
              <h3 className="font-editorial text-2xl font-semibold text-[#222423] dark:text-[#F2F2EE] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[#222423]/70 dark:text-[#C8C7C0] leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default HomePage;
