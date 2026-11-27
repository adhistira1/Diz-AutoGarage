import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';

function CartPage({ cart = [], onUpdateQty, onRemove }) {
  const { t, formatPrice } = useLanguage();

  if (cart.length === 0) {
    return (
      <main className="max-w-[1200px] mx-auto px-6 py-14">
        <div className="editorial-border rounded-xl bg-[#E5E4DE]/60 dark:bg-[#1E201D] px-6 py-16 text-center flex flex-col items-center">
          <div className="editorial-border w-20 h-20 rounded-full bg-[#F2F2EE] dark:bg-[#141513] flex items-center justify-center mb-5 text-[#9E7B56] dark:text-[#C49B6E]">
            <svg
              width="34"
              height="34"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </div>

          <h1 className="font-editorial text-3xl font-semibold text-[#222423] dark:text-[#F2F2EE] mb-2">
            {t.cart.emptyTitle}
          </h1>
          <p className="text-sm text-[#222423]/70 dark:text-[#C8C7C0] max-w-md mb-7">
            {t.cart.emptyDesc}
          </p>

          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#4A5240] hover:bg-[#3A4132] dark:bg-[#5D6750] dark:hover:bg-[#6A755B] text-[#F2F2EE] text-sm font-medium transition-colors"
          >
            {t.cart.startShopping}
          </Link>
        </div>
      </main>
    );
  }

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <main className="max-w-[1200px] mx-auto px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#9E7B56] dark:text-[#C49B6E] mb-1">
            {t.cart.summaryBadge}
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#222423] dark:text-[#F2F2EE]">
            {t.cart.title}
          </h1>
        </div>

        <Link
          to="/products"
          className="text-sm font-medium text-[#222423]/75 dark:text-[#C8C7C0] hover:text-[#4A5240] dark:hover:text-[#C49B6E] transition-colors"
        >
          {t.cart.continueShopping}
        </Link>
      </div>

      <div className="cart-layout">
        <div className="flex flex-col gap-4">
          {cart.map((item) => (
            <article key={item.id} className="cart-item">
              <Link
                to={`/product/${item.id}`}
                className="editorial-border w-24 h-16 sm:w-28 sm:h-20 rounded-lg bg-[#F2F2EE] dark:bg-[#141513] overflow-hidden shrink-0"
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-cover object-center"
                />
              </Link>

              <div className="flex-1 min-w-0 flex flex-col gap-1">
                <Link
                  to={`/product/${item.id}`}
                  className="text-sm sm:text-base font-semibold text-[#222423] dark:text-[#F2F2EE] hover:text-[#4A5240] dark:hover:text-[#C49B6E] transition-colors truncate"
                >
                  {item.title}
                </Link>
                <span className="text-xs text-[#222423]/65 dark:text-[#A8A7A0]">
                  {t.cart.unitPrice}: {formatPrice(item.price)}
                </span>

                <div className="mt-2 flex flex-wrap items-center gap-4">
                  <div className="qty-stepper" aria-label={item.title}>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                      aria-label={`Decrease ${item.title}`}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                      disabled={item.stock !== undefined && item.quantity >= item.stock}
                      aria-label={`Increase ${item.title}`}
                    >
                      +
                    </button>
                  </div>

                  <span className="text-sm font-bold text-[#222423] dark:text-[#F2F2EE]">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onRemove(item.id)}
                className="p-2 rounded-md text-[#222423]/55 dark:text-[#A8A7A0] hover:text-[#9E7B56] dark:hover:text-[#C49B6E] hover:bg-[#F2F2EE] dark:hover:bg-[#141513] transition-colors cursor-pointer self-start"
                aria-label={`Remove ${item.title}`}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 6h18" />
                  <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                  <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                  <line x1="10" x2="10" y1="11" y2="17" />
                  <line x1="14" x2="14" y1="11" y2="17" />
                </svg>
              </button>
            </article>
          ))}
        </div>

        <aside className="order-summary-card" aria-label={t.cart.orderSummary}>
          <h2 className="font-editorial text-2xl font-semibold text-[#222423] dark:text-[#F2F2EE] pb-4 border-b border-[#222423]/8 dark:border-white/10">
            {t.cart.orderSummary}
          </h2>

          <div className="flex flex-col gap-3 py-5 border-b border-[#222423]/8 dark:border-white/10 text-sm">
            <div className="flex items-center justify-between text-[#222423]/75 dark:text-[#C8C7C0]">
              <span>{t.cart.subtotal}</span>
              <span className="font-medium text-[#222423] dark:text-[#F2F2EE]">
                {formatPrice(subtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between text-[#222423]/75 dark:text-[#C8C7C0]">
              <span>{t.cart.estimatedTax}</span>
              <span className="font-medium text-[#222423] dark:text-[#F2F2EE]">
                {formatPrice(tax)}
              </span>
            </div>
            <div className="flex items-center justify-between text-[#222423]/75 dark:text-[#C8C7C0]">
              <span>{t.cart.shipping}</span>
              <span className="font-medium text-[#4A5240] dark:text-[#C49B6E]">
                {t.cart.free}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between py-5">
            <span className="text-sm font-semibold text-[#222423] dark:text-[#F2F2EE]">
              {t.cart.finalTotal}
            </span>
            <strong className="text-xl font-bold text-[#222423] dark:text-[#F2F2EE]">
              {formatPrice(total)}
            </strong>
          </div>

          <Link
            to="/checkout"
            className="w-full inline-flex items-center justify-center py-3.5 px-6 rounded-md bg-[#4A5240] hover:bg-[#3A4132] dark:bg-[#5D6750] dark:hover:bg-[#6A755B] text-[#F2F2EE] text-sm font-medium transition-colors"
          >
            {t.cart.proceedToCheckout}
          </Link>
        </aside>
      </div>
    </main>
  );
}

export default CartPage;
