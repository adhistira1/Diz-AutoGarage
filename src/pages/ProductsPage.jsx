import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Sidebar from '../components/Sidebar';
import { useLanguage } from '../hooks/useLanguage';

const SKELETON_COUNT = 8;

function ProductsPage({
  products = [],
  isLoading = false,
  error = '',
  onAddToCart,
}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const { t } = useLanguage();
  const selectedCategory = searchParams.get('category') || 'all';

  const [searchQuery, setSearchQuery] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);

  function handleSelectCategory(category) {
    if (category === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  }

  const categories = ['all', ...new Set(products.map((p) => p.category))];
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(normalizedQuery);
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory;
    const matchesStock = !inStockOnly || product.stock > 0;
    return matchesSearch && matchesCategory && matchesStock;
  });

  const hasActiveFilters =
    searchQuery.trim() !== '' || selectedCategory !== 'all' || inStockOnly;

  function handleResetFilters() {
    setSearchQuery('');
    handleSelectCategory('all');
    setInStockOnly(false);
  }

  const categoryLabels = {
    all: t.catalog.all,
    'sport-car': t.hero.categories['sport-car'],
    'suv-sedan': t.hero.categories['suv-sedan'],
    motorcycle: t.hero.categories.motorcycle,
  };

  function renderContent() {
    if (isLoading) {
      return (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          aria-busy="true"
          aria-label="Loading products"
        >
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <div
              key={index}
              className="hairline-border rounded-lg bg-[#E5E4DE] overflow-hidden"
            >
              <div className="aspect-square w-full shimmer" />
              <div className="p-4 flex flex-col gap-2.5">
                <div className="h-3 w-2/5 rounded shimmer" />
                <div className="h-3.5 w-full rounded shimmer" />
                <div className="h-3.5 w-2/3 rounded shimmer" />
                <div className="h-9 rounded-md mt-1.5 shimmer" />
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (error) {
      return (
        <div
          className="hairline-border rounded-lg bg-[#E5E4DE] p-10 text-center"
          role="alert"
        >
          <p className="text-lg font-bold text-[#9E7B56] mb-1.5">
            {t.catalog.loadingErrorTitle}
          </p>
          <p className="text-sm text-[#222423]/75">{error}</p>
        </div>
      );
    }

    if (products.length === 0) {
      return (
        <div className="hairline-border rounded-lg bg-[#E5E4DE] p-10 text-center">
          <p className="text-lg font-bold text-[#222423] mb-1.5">
            {t.catalog.emptyDataTitle}
          </p>
          <p className="text-sm text-[#222423]/70">{t.catalog.emptyDataDesc}</p>
        </div>
      );
    }

    if (filteredProducts.length === 0) {
      return (
        <div className="hairline-border rounded-lg bg-[#E5E4DE] p-10 text-center">
          <p className="text-lg font-bold text-[#222423] mb-1.5">
            {t.catalog.emptyFilterTitle}
          </p>
          <p className="text-sm text-[#222423]/70">
            {t.catalog.emptyFilterDesc}
          </p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product, index) => (
          <ProductCard
            key={`${selectedCategory}-${inStockOnly}-${product.id}`}
            product={product}
            index={index}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    );
  }

  return (
    <main className="max-w-[1200px] mx-auto px-6 py-10">
      <header className="pb-8 mb-8 border-b border-[#222423]/8">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#9E7B56] mb-2">
          {t.hero.edition}
        </p>
        <h1 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#222423] mb-2">
          {t.catalog.pageTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#222423]/70 max-w-2xl">
          {t.catalog.pageSubtitle}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-8 items-start">
        <Sidebar
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
          products={products}
          inStockOnly={inStockOnly}
          onToggleInStock={setInStockOnly}
          onResetFilters={handleResetFilters}
          hasActiveFilters={hasActiveFilters}
        />

        <div className="min-w-0">
          <section
            className="flex flex-col gap-4 mb-6"
            aria-label="Product search and filter"
          >
            <div className="relative flex items-center max-w-[420px] w-full">
              <svg
                className="absolute left-3.5 text-[#222423]/45 pointer-events-none"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="text"
                className="hairline-border w-full py-2.5 pl-10 pr-10 rounded-md bg-[#E5E4DE]/70 text-[#222423] placeholder:text-[#222423]/45 text-sm focus:outline-none focus:bg-[#E5E4DE] transition-colors"
                placeholder={t.catalog.searchPlaceholder}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label={t.catalog.searchPlaceholder}
              />
              {searchQuery !== '' && (
                <button
                  type="button"
                  className="absolute right-2.5 inline-flex items-center justify-center w-6 h-6 rounded hover:bg-[#dad8d0] text-[#222423]/60 hover:text-[#222423] text-xs cursor-pointer"
                  onClick={() => setSearchQuery('')}
                  aria-label={t.catalog.clearSearch}
                >
                  ✕
                </button>
              )}
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Category tabs"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`hairline-border px-3.5 py-1.5 rounded-md text-xs font-medium capitalize transition-colors cursor-pointer ${
                    selectedCategory === category
                      ? 'bg-[#4A5240] text-[#F2F2EE]'
                      : 'bg-[#E5E4DE] text-[#222423] hover:bg-[#dad8d0]'
                  }`}
                  onClick={() => handleSelectCategory(category)}
                >
                  {categoryLabels[category] || category}
                </button>
              ))}
            </div>
          </section>

          {renderContent()}
        </div>
      </div>
    </main>
  );
}

export default ProductsPage;
