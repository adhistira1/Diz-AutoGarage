import { useLanguage } from '../hooks/useLanguage';

function Sidebar({
  categories,
  selectedCategory,
  onSelectCategory,
  products,
  inStockOnly,
  onToggleInStock,
  onResetFilters,
  hasActiveFilters,
}) {
  const { t } = useLanguage();

  function getCategoryCount(category) {
    if (category === 'all') return products.length;
    return products.filter((product) => product.category === category).length;
  }

  return (
    <aside
      className="lg:sticky lg:top-24 flex flex-col gap-4"
      aria-label="Filter produk"
    >
      <div className="hairline-border rounded-lg bg-[#E5E4DE] dark:bg-[#1E201D] p-4">
        <h2 className="text-xs font-bold uppercase tracking-[0.08em] text-[#222423]/65 dark:text-[#A8A7A0] mb-3">
          {t.catalog.categoriesTitle}
        </h2>
        <ul className="flex flex-col gap-1">
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <li key={category}>
                <button
                  type="button"
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm font-medium capitalize transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#4A5240] dark:bg-[#5D6750] text-[#F2F2EE] font-semibold'
                      : 'text-[#222423] dark:text-[#E5E4DE] hover:bg-[#F2F2EE]/70 dark:hover:bg-[#2a2d28]'
                  }`}
                  onClick={() => onSelectCategory(category)}
                >
                  <span>
                    {category === 'all'
                      ? t.catalog.allProducts
                      : t.hero.categories[category] || category}
                  </span>
                  <span
                    className={`text-xs font-semibold px-1.5 py-0.5 rounded ${
                      isActive
                        ? 'bg-[#9E7B56] dark:bg-[#C49B6E] text-white dark:text-[#141513]'
                        : 'bg-[#F2F2EE] dark:bg-[#141513] text-[#222423]/75 dark:text-[#C8C7C0]'
                    }`}
                  >
                    {getCategoryCount(category)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="hairline-border rounded-lg bg-[#E5E4DE] dark:bg-[#1E201D] p-4">
        <h2 className="text-xs font-bold uppercase tracking-[0.08em] text-[#222423]/65 dark:text-[#A8A7A0] mb-3">
          {t.catalog.availabilityTitle}
        </h2>
        <label className="flex items-center gap-2.5 text-sm text-[#222423] dark:text-[#E5E4DE] cursor-pointer">
          <input
            type="checkbox"
            className="w-4 h-4 accent-[#4A5240] dark:accent-[#C49B6E] cursor-pointer"
            checked={inStockOnly}
            onChange={(e) => onToggleInStock(e.target.checked)}
          />
          <span>{t.catalog.inStockOnly}</span>
        </label>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          className="hairline-border w-full py-2.5 px-4 rounded-lg bg-[#E5E4DE] dark:bg-[#1E201D] hover:bg-[#dad8d0] dark:hover:bg-[#2a2d28] text-[#9E7B56] dark:text-[#C49B6E] text-sm font-semibold transition-colors cursor-pointer"
          onClick={onResetFilters}
        >
          {t.catalog.resetFilters}
        </button>
      )}
    </aside>
  );
}

export default Sidebar;
