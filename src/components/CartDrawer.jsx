import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';

function CartDrawer({ isOpen, onClose, cart = [], onUpdateQty, onRemove }) {
  const { t, formatPrice } = useLanguage();

  if (!isOpen) return null;

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="fixed inset-0 z-60 flex justify-end" role="dialog" aria-modal="true" aria-label={t.drawer.title}>
      <div
        className="fixed inset-0 bg-[#222423]/35 dark:bg-black/60 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-full max-w-[400px] h-full bg-[#F2F2EE] dark:bg-[#141513] border-l border-[#222423]/10 dark:border-white/10 flex flex-col">
        <div className="px-6 py-5 border-b border-[#222423]/10 dark:border-white/10 flex items-center justify-between">
          <h2 className="font-editorial text-2xl font-semibold text-[#222423] dark:text-[#F2F2EE]">
            {t.drawer.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.drawer.close}
            className="w-8 h-8 rounded-md hover:bg-[#E5E4DE] dark:hover:bg-[#1E201D] text-[#222423]/70 dark:text-[#C8C7C0] hover:text-[#222423] dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <p className="text-sm text-[#222423]/65 dark:text-[#A8A7A0] text-center py-12">
              {t.drawer.empty}
            </p>
          ) : (
            <ul className="flex flex-col gap-4">
              {cart.map((item) => (
                <li
                  key={item.id}
                  className="editorial-border rounded-lg bg-[#E5E4DE]/60 dark:bg-[#1E201D] p-3 flex items-center gap-3"
                >
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-20 h-14 rounded-md object-cover object-center bg-[#F2F2EE] dark:bg-[#141513] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-[#222423] dark:text-[#F2F2EE] truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#222423]/65 dark:text-[#C8C7C0] mb-2">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                    <div className="inline-flex items-center gap-2">
                      <div className="qty-stepper">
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
                      <button
                        type="button"
                        onClick={() => onRemove(item.id)}
                        className="text-xs text-[#9E7B56] dark:text-[#C49B6E] hover:text-[#222423] dark:hover:text-white transition-colors cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t border-[#222423]/10 dark:border-white/10 bg-[#E5E4DE]/45 dark:bg-[#1E201D] flex flex-col gap-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#222423]/75 dark:text-[#C8C7C0]">
                {t.drawer.subtotal}
              </span>
              <strong className="text-lg font-bold text-[#222423] dark:text-[#F2F2EE]">
                {formatPrice(subtotal)}
              </strong>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Link
                to="/cart"
                onClick={onClose}
                className="editorial-border py-2.5 px-4 rounded-md bg-[#F2F2EE] dark:bg-[#141513] hover:bg-white dark:hover:bg-[#2a2d28] text-center text-xs font-semibold text-[#222423] dark:text-[#F2F2EE] transition-colors"
              >
                {t.drawer.viewCart}
              </Link>
              <Link
                to="/checkout"
                onClick={onClose}
                className="py-2.5 px-4 rounded-md bg-[#4A5240] hover:bg-[#3A4132] dark:bg-[#5D6750] dark:hover:bg-[#6A755B] text-center text-xs font-semibold text-[#F2F2EE] transition-colors"
              >
                {t.drawer.checkout}
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;
