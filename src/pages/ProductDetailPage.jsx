import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';

function getStockStatus(stock, t) {
  if (stock === 0) {
    return {
      label: t.product.outOfStock,
      className: 'bg-[#F2F2EE] text-[#9E7B56] border border-[#9E7B56]/35',
    };
  }
  if (stock <= 5) {
    return {
      label: t.detail.lowStockWithCount(stock),
      className: 'bg-[#9E7B56]/15 text-[#7c5e3f] border border-[#9E7B56]/30',
    };
  }
  return {
    label: t.detail.inStockWithCount(stock),
    className: 'bg-[#4A5240]/12 text-[#4A5240] border border-[#4A5240]/25',
  };
}

function ProductDetailPage({ products = [], onAddToCart }) {
  const { id } = useParams();
  const { t, formatPrice } = useLanguage();
  const product = products.find((item) => String(item.id) === String(id));

  const [selectedImage, setSelectedImage] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (!product) {
    return (
      <main className="max-w-[1200px] mx-auto px-6 py-10">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#222423]/75 dark:text-[#C8C7C0] hover:text-[#4A5240] dark:hover:text-[#C49B6E] transition-colors mb-6"
        >
          {t.detail.backToCatalog}
        </Link>

        <div
          className="editorial-border rounded-xl bg-[#E5E4DE] dark:bg-[#1E201D] p-12 text-center"
          role="alert"
        >
          <p className="font-editorial text-2xl font-semibold text-[#222423] dark:text-[#F2F2EE] mb-2">
            {t.detail.notFoundTitle}
          </p>
          <p className="text-sm text-[#222423]/70 dark:text-[#C8C7C0] mb-6">
            {t.detail.notFoundDesc}
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#4A5240] hover:bg-[#3A4132] dark:bg-[#5D6750] dark:hover:bg-[#6A755B] text-[#F2F2EE] text-sm font-medium transition-colors"
          >
            {t.detail.backToCatalog}
          </Link>
        </div>
      </main>
    );
  }

  const {
    title,
    price,
    stock,
    thumbnail,
    category,
    rating,
    description,
    images,
    brand,
    specs,
    warrantyInformation,
    shippingInformation,
  } = product;
  const galleryImages =
    Array.isArray(images) && images.length > 0 ? images : [thumbnail];
  const activeImage =
    selectedImage && galleryImages.includes(selectedImage)
      ? selectedImage
      : galleryImages[0];
  const stockStatus = getStockStatus(stock, t);

  function handleDecrease() {
    setQuantity((prev) => Math.max(1, prev - 1));
  }

  function handleIncrease() {
    setQuantity((prev) => Math.min(stock, prev + 1));
  }

  return (
    <main className="max-w-[1200px] mx-auto px-6 py-10">
      <Link
        to="/products"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#222423]/75 dark:text-[#C8C7C0] hover:text-[#4A5240] dark:hover:text-[#C49B6E] transition-colors mb-6"
      >
        {t.detail.backToCatalog}
      </Link>

      <div className="detail-layout">
        <div className="detail-gallery">
          <div className="editorial-border aspect-[4/3] rounded-xl bg-[#E5E4DE]/60 dark:bg-[#1E201D] overflow-hidden flex items-center justify-center">
            <img
              src={activeImage}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>

          {galleryImages.length > 1 && (
            <div className="detail-thumbnails" role="group" aria-label="Vehicle gallery">
              {galleryImages.map((imgUrl, idx) => (
                <button
                  key={imgUrl + idx}
                  type="button"
                  onClick={() => setSelectedImage(imgUrl)}
                  className={`detail-thumb-btn ${
                    activeImage === imgUrl ? 'active' : ''
                  }`}
                  aria-label={`Photo ${idx + 1}`}
                >
                  <img
                    src={imgUrl}
                    alt={`${title} ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="editorial-border rounded-xl bg-[#E5E4DE]/60 dark:bg-[#1E201D] p-6 sm:p-8 flex flex-col gap-5">
          <div>
            <span className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#9E7B56] dark:text-[#C49B6E]">
              {t.hero.categories[category] || category}
            </span>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#222423] dark:text-[#F2F2EE] leading-tight mt-1.5">
              {title}
            </h1>
          </div>

          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#222423]/8 dark:border-white/10">
            <span className="text-2xl font-bold text-[#222423] dark:text-[#F2F2EE]">
              {formatPrice(price)}
            </span>

            <span
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#222423]/80 dark:text-[#C8C7C0]"
              aria-label={`Rating ${rating} / 5`}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-[#9E7B56] dark:text-[#C49B6E]"
                aria-hidden="true"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span>{rating}</span>
            </span>
          </div>

          <p className="text-sm sm:text-base text-[#222423]/75 dark:text-[#C8C7C0] leading-relaxed">
            {description}
          </p>

          {/* Technical Automotive Specifications */}
          <div className="rounded-lg bg-[#F2F2EE] dark:bg-[#141513] editorial-border p-4 flex flex-col gap-2 text-xs">
            <p className="font-bold uppercase tracking-[0.12em] text-[#9E7B56] dark:text-[#C49B6E]">
              {t.detail.specsTitle}
            </p>
            {brand && (
              <div className="flex items-center justify-between text-[#222423]/80 dark:text-[#C8C7C0]">
                <span>{t.detail.brandLabel}</span>
                <span className="font-semibold text-[#222423] dark:text-[#F2F2EE]">{brand}</span>
              </div>
            )}
            {specs?.engine && (
              <div className="flex items-center justify-between text-[#222423]/80 dark:text-[#C8C7C0]">
                <span>{t.detail.engineLabel}</span>
                <span className="font-semibold text-[#222423] dark:text-[#F2F2EE]">{specs.engine}</span>
              </div>
            )}
            {specs?.power && (
              <div className="flex items-center justify-between text-[#222423]/80 dark:text-[#C8C7C0]">
                <span>{t.detail.powerLabel}</span>
                <span className="font-semibold text-[#222423] dark:text-[#F2F2EE]">{specs.power}</span>
              </div>
            )}
            {specs?.transmission && (
              <div className="flex items-center justify-between text-[#222423]/80 dark:text-[#C8C7C0]">
                <span>{t.detail.transmissionLabel}</span>
                <span className="font-semibold text-[#222423] dark:text-[#F2F2EE]">{specs.transmission}</span>
              </div>
            )}
            {specs?.year && (
              <div className="flex items-center justify-between text-[#222423]/80 dark:text-[#C8C7C0]">
                <span>{t.detail.yearLabel}</span>
                <span className="font-semibold text-[#222423] dark:text-[#F2F2EE]">{specs.year}</span>
              </div>
            )}
            {warrantyInformation && (
              <div className="flex items-center justify-between text-[#222423]/80 dark:text-[#C8C7C0]">
                <span>{t.detail.warrantyLabel}</span>
                <span className="font-medium text-[#222423] dark:text-[#F2F2EE]">{warrantyInformation}</span>
              </div>
            )}
            {shippingInformation && (
              <div className="flex items-center justify-between text-[#222423]/80 dark:text-[#C8C7C0]">
                <span>{t.detail.shippingLabel}</span>
                <span className="font-medium text-[#222423] dark:text-[#F2F2EE]">{shippingInformation}</span>
              </div>
            )}
          </div>

          <div>
            <span
              className={`inline-block text-xs font-medium px-2.5 py-1 rounded ${stockStatus.className}`}
            >
              {stockStatus.label}
            </span>
          </div>

          <div className="flex flex-col gap-3 mt-auto pt-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#222423]/65 dark:text-[#A8A7A0]">
                {t.detail.quantity}
              </span>

              <div className="qty-stepper" aria-label={t.detail.quantity}>
                <button
                  type="button"
                  onClick={handleDecrease}
                  disabled={stock === 0 || quantity <= 1}
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span>{stock === 0 ? 0 : quantity}</span>
                <button
                  type="button"
                  onClick={handleIncrease}
                  disabled={stock === 0 || quantity >= stock}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onAddToCart(product, quantity)}
              disabled={stock === 0}
              className="w-full py-3.5 px-6 rounded-md bg-[#4A5240] hover:bg-[#3A4132] dark:bg-[#5D6750] dark:hover:bg-[#6A755B] text-[#F2F2EE] text-sm font-medium transition-colors cursor-pointer disabled:bg-[#E5E4DE] disabled:text-[#222423]/40 dark:disabled:bg-[#141513] dark:disabled:text-[#F2F2EE]/30 disabled:cursor-not-allowed"
            >
              {t.detail.addToCartFull}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default ProductDetailPage;
