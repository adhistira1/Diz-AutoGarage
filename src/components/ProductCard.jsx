import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';

function getStockStatus(stock, t) {
  if (stock === 0) {
    return {
      label: t.product.outOfStock,
      className:
        'bg-[#F2F2EE] text-[#9E7B56] border border-[#9E7B56]/35 dark:bg-[#141513] dark:text-[#C49B6E] dark:border-[#C49B6E]/35',
    };
  }
  if (stock <= 5) {
    return {
      label: t.product.lowStock,
      className:
        'bg-[#9E7B56]/15 text-[#7c5e3f] border border-[#9E7B56]/30 dark:bg-[#C49B6E]/15 dark:text-[#d8b48c] dark:border-[#C49B6E]/30',
    };
  }
  return {
    label: t.product.inStock,
    className:
      'bg-[#4A5240]/12 text-[#4A5240] border border-[#4A5240]/25 dark:bg-[#5D6750]/25 dark:text-[#c7d1ba] dark:border-[#5D6750]/40',
  };
}

function ProductCard({ product, onAddToCart, index = 0 }) {
  const { id, title, price, stock, thumbnail, category, rating } = product;
  const { t, formatPrice } = useLanguage();
  const stockStatus = getStockStatus(stock, t);
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    isHovered: false,
  });

  function handleMouseMove(e) {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setTilt({
      rotateY: (px - 0.5) * 8,
      rotateX: (0.5 - py) * 8,
      isHovered: true,
    });
  }

  function handleMouseLeave() {
    setTilt({
      rotateX: 0,
      rotateY: 0,
      isHovered: false,
    });
  }

  return (
    <div
      className="animate-card-in"
      style={{
        perspective: '1000px',
        animationDelay: `${Math.min(index, 11) * 40}ms`,
      }}
    >
      <article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="product-card-3d hairline-border rounded-lg bg-[#E5E4DE] dark:bg-[#1E201D] overflow-hidden flex flex-col h-full"
        style={{
          transform: tilt.isHovered
            ? `rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg)`
            : 'rotateX(0deg) rotateY(0deg)',
          transition: tilt.isHovered
            ? 'transform 0.08s ease-out'
            : 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <Link
          to={`/product/${id}`}
          className="aspect-[4/3] bg-[#F2F2EE] dark:bg-[#141513] overflow-hidden flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <img
            src={thumbnail}
            alt={title}
            className="product-image-3d w-full h-full object-cover object-center"
            loading="lazy"
          />
        </Link>

        <div className="p-4 flex flex-col gap-2 flex-1">
          <span className="text-[0.7rem] font-semibold uppercase tracking-[0.08em] text-[#9E7B56] dark:text-[#C49B6E]">
            {t.hero.categories[category] || category}
          </span>

          <h2
            className="text-[0.95rem] font-semibold text-[#222423] dark:text-[#F2F2EE] line-clamp-1"
            title={title}
          >
            <Link
              to={`/product/${id}`}
              className="hover:text-[#4A5240] dark:hover:text-[#C49B6E] transition-colors"
            >
              {title}
            </Link>
          </h2>

          <div className="flex items-center justify-between gap-2">
            <span className="text-base font-bold text-[#222423] dark:text-[#F2F2EE]">
              {formatPrice(price)}
            </span>
            <span
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#222423]/75 dark:text-[#C8C7C0]"
              aria-label={`Rating ${rating} / 5`}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-[#9E7B56] dark:text-[#C49B6E]"
                aria-hidden="true"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              {rating}
            </span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span
              className={`inline-block text-[0.7rem] font-medium px-2 py-0.5 rounded ${stockStatus.className}`}
            >
              {stockStatus.label}
            </span>

            <Link
              to={`/product/${id}`}
              className="text-xs font-medium text-[#9E7B56] dark:text-[#C49B6E] hover:text-[#4A5240] dark:hover:text-[#F2F2EE] transition-colors"
            >
              {t.product.viewDetail}
            </Link>
          </div>

          <button
            type="button"
            className="mt-auto w-full py-2.5 px-4 rounded-md bg-[#4A5240] hover:bg-[#3d4435] dark:bg-[#5D6750] dark:hover:bg-[#6A755B] text-[#F2F2EE] text-sm font-medium transition-colors cursor-pointer disabled:bg-[#F2F2EE]/60 disabled:text-[#222423]/40 dark:disabled:bg-[#141513] dark:disabled:text-[#F2F2EE]/30 disabled:cursor-not-allowed"
            disabled={stock === 0}
            onClick={() => onAddToCart(product)}
          >
            {t.product.addToCart}
          </button>
        </div>
      </article>
    </div>
  );
}

export default ProductCard;
