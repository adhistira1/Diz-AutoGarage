import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';

function generateOrderId() {
  const code = Math.floor(1000 + Math.random() * 9000);
  return `ORD-2026-${code}`;
}

function CheckoutPage({ cart = [], onClearCart }) {
  const { t, formatPrice } = useLanguage();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
  });
  const [shippingId, setShippingId] = useState('regular');
  const [paymentId, setPaymentId] = useState('va');
  const [orderSuccess, setOrderSuccess] = useState(null);

  const shippingOptions = [
    { id: 'regular', label: t.checkout.shippingRegular, cost: 0 },
    { id: 'express', label: t.checkout.shippingExpress, cost: 450 },
  ];

  const paymentOptions = [
    { id: 'va', label: t.checkout.paymentVA },
    { id: 'card', label: t.checkout.paymentCard },
    { id: 'qris', label: t.checkout.paymentQRIS },
  ];

  const selectedPayment =
    paymentOptions.find((opt) => opt.id === paymentId) || paymentOptions[0];

  if (orderSuccess) {
    return (
      <main className="max-w-[1200px] mx-auto px-6 py-12">
        <div className="success-invoice-card">
          <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center mx-auto mb-5">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>

          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#9E7B56] dark:text-[#C49B6E] mb-1">
            {t.checkout.successEyebrow}
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#222423] dark:text-[#F2F2EE] mb-2">
            {t.checkout.thankYou}, {orderSuccess.customerName}
          </h1>
          <p className="text-sm text-[#222423]/70 dark:text-[#C8C7C0] mb-6">
            {t.checkout.confirmedPrefix}{' '}
            <strong className="text-[#222423] dark:text-[#F2F2EE]">
              {orderSuccess.orderId}
            </strong>
            .
          </p>

          <div className="text-left rounded-lg bg-[#F2F2EE] dark:bg-[#141513] editorial-border p-5 mb-6 flex flex-col gap-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-[#222423]/65 dark:text-[#A8A7A0]">
                {t.checkout.orderNumber}
              </span>
              <span className="font-semibold text-[#222423] dark:text-[#F2F2EE]">
                {orderSuccess.orderId}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#222423]/65 dark:text-[#A8A7A0]">
                {t.checkout.paymentMethod}
              </span>
              <span className="font-medium text-[#222423] dark:text-[#F2F2EE]">
                {orderSuccess.paymentMethod}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#222423]/65 dark:text-[#A8A7A0]">
                {t.checkout.shippingMethod}
              </span>
              <span className="font-medium text-[#222423] dark:text-[#F2F2EE]">
                {orderSuccess.shippingLabel}
              </span>
            </div>

            <div className="pt-3 border-t border-[#222423]/8 dark:border-white/10 flex flex-col gap-2">
              {orderSuccess.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between text-xs text-[#222423]/80 dark:text-[#C8C7C0]"
                >
                  <span className="truncate pr-3">
                    {item.title} × {item.quantity}
                  </span>
                  <span className="font-semibold shrink-0 text-[#222423] dark:text-[#F2F2EE]">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#222423]/8 dark:border-white/10 flex items-center justify-between text-base">
              <span className="font-semibold text-[#222423] dark:text-[#F2F2EE]">
                {t.checkout.totalPaid}
              </span>
              <strong className="font-bold text-[#4A5240] dark:text-[#C49B6E]">
                {formatPrice(orderSuccess.total)}
              </strong>
            </div>
          </div>

          <Link
            to="/"
            className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-[#4A5240] hover:bg-[#3A4132] dark:bg-[#5D6750] dark:hover:bg-[#6A755B] text-[#F2F2EE] text-sm font-medium transition-colors"
          >
            {t.checkout.backToHome}
          </Link>
        </div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="max-w-[1200px] mx-auto px-6 py-14">
        <div
          className="editorial-border rounded-xl bg-[#E5E4DE]/60 dark:bg-[#1E201D] px-6 py-14 text-center flex flex-col items-center"
          role="alert"
        >
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[#9E7B56] dark:text-[#C49B6E] mb-2">
            {t.checkout.emptyEyebrow}
          </p>
          <h1 className="font-editorial text-3xl font-semibold text-[#222423] dark:text-[#F2F2EE] mb-2">
            {t.checkout.emptyTitle}
          </h1>
          <p className="text-sm text-[#222423]/70 dark:text-[#C8C7C0] max-w-md mb-7">
            {t.checkout.emptyDesc}
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#4A5240] hover:bg-[#3A4132] dark:bg-[#5D6750] dark:hover:bg-[#6A755B] text-[#F2F2EE] text-sm font-medium transition-colors"
          >
            {t.checkout.backToCatalog}
          </Link>
        </div>
      </main>
    );
  }

  const selectedShipping =
    shippingOptions.find((opt) => opt.id === shippingId) || shippingOptions[0];
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const tax = subtotal * 0.1;
  const total = subtotal + selectedShipping.cost + tax;

  function handleInputChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setOrderSuccess({
      orderId: generateOrderId(),
      customerName: formData.fullName.trim(),
      paymentMethod: selectedPayment.label,
      shippingLabel: selectedShipping.label,
      total,
      items: cart,
    });
    onClearCart();
  }

  return (
    <main className="max-w-[1200px] mx-auto px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#9E7B56] dark:text-[#C49B6E] mb-1">
            {t.checkout.eyebrow}
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#222423] dark:text-[#F2F2EE]">
            {t.checkout.title}
          </h1>
        </div>

        <Link
          to="/cart"
          className="text-sm font-medium text-[#222423]/75 dark:text-[#C8C7C0] hover:text-[#4A5240] dark:hover:text-[#C49B6E] transition-colors"
        >
          {t.checkout.backToCart}
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="checkout-grid">
        <div className="flex flex-col gap-6">
          <section className="editorial-border rounded-xl bg-[#E5E4DE]/60 dark:bg-[#1E201D] p-6">
            <h2 className="font-editorial text-2xl font-semibold text-[#222423] dark:text-[#F2F2EE] mb-4">
              {t.checkout.contactShipping}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label
                  htmlFor="fullName"
                  className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#222423]/75 dark:text-[#C8C7C0] mb-1.5"
                >
                  {t.checkout.fullName}
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder={t.checkout.fullNamePlaceholder}
                  className="hairline-border w-full px-3.5 py-2.5 rounded-md bg-[#F2F2EE] dark:bg-[#141513] text-sm text-[#222423] dark:text-[#F2F2EE] placeholder:text-[#222423]/40 dark:placeholder:text-[#A8A7A0] focus:outline-none focus:border-[#4A5240] dark:focus:border-[#C49B6E]"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#222423]/75 dark:text-[#C8C7C0] mb-1.5"
                >
                  {t.checkout.email}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="nama@email.com"
                  className="hairline-border w-full px-3.5 py-2.5 rounded-md bg-[#F2F2EE] dark:bg-[#141513] text-sm text-[#222423] dark:text-[#F2F2EE] placeholder:text-[#222423]/40 dark:placeholder:text-[#A8A7A0] focus:outline-none focus:border-[#4A5240] dark:focus:border-[#C49B6E]"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="address"
                  className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#222423]/75 dark:text-[#C8C7C0] mb-1.5"
                >
                  {t.checkout.address}
                </label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  required
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder={t.checkout.addressPlaceholder}
                  className="hairline-border w-full px-3.5 py-2.5 rounded-md bg-[#F2F2EE] dark:bg-[#141513] text-sm text-[#222423] dark:text-[#F2F2EE] placeholder:text-[#222423]/40 dark:placeholder:text-[#A8A7A0] focus:outline-none focus:border-[#4A5240] dark:focus:border-[#C49B6E]"
                />
              </div>

              <div>
                <label
                  htmlFor="city"
                  className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#222423]/75 dark:text-[#C8C7C0] mb-1.5"
                >
                  {t.checkout.city}
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  required
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder={t.checkout.cityPlaceholder}
                  className="hairline-border w-full px-3.5 py-2.5 rounded-md bg-[#F2F2EE] dark:bg-[#141513] text-sm text-[#222423] dark:text-[#F2F2EE] placeholder:text-[#222423]/40 dark:placeholder:text-[#A8A7A0] focus:outline-none focus:border-[#4A5240] dark:focus:border-[#C49B6E]"
                />
              </div>

              <div>
                <label
                  htmlFor="postalCode"
                  className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#222423]/75 dark:text-[#C8C7C0] mb-1.5"
                >
                  {t.checkout.postalCode}
                </label>
                <input
                  id="postalCode"
                  name="postalCode"
                  type="text"
                  required
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  placeholder="12345"
                  className="hairline-border w-full px-3.5 py-2.5 rounded-md bg-[#F2F2EE] dark:bg-[#141513] text-sm text-[#222423] dark:text-[#F2F2EE] placeholder:text-[#222423]/40 dark:placeholder:text-[#A8A7A0] focus:outline-none focus:border-[#4A5240] dark:focus:border-[#C49B6E]"
                />
              </div>
            </div>
          </section>

          <section className="editorial-border rounded-xl bg-[#E5E4DE]/60 dark:bg-[#1E201D] p-6">
            <h2 className="font-editorial text-2xl font-semibold text-[#222423] dark:text-[#F2F2EE] mb-4">
              {t.checkout.shippingMethod}
            </h2>
            <div className="flex flex-col gap-3">
              {shippingOptions.map((opt) => (
                <label
                  key={opt.id}
                  className={`radio-card ${shippingId === opt.id ? 'active' : ''}`}
                >
                  <input
                    type="radio"
                    name="shipping"
                    value={opt.id}
                    checked={shippingId === opt.id}
                    onChange={() => setShippingId(opt.id)}
                    className="accent-[#4A5240] dark:accent-[#C49B6E]"
                  />
                  <span className="text-sm font-medium text-[#222423] dark:text-[#F2F2EE]">
                    {opt.label}
                  </span>
                </label>
              ))}
            </div>
          </section>

          <section className="editorial-border rounded-xl bg-[#E5E4DE]/60 dark:bg-[#1E201D] p-6">
            <h2 className="font-editorial text-2xl font-semibold text-[#222423] dark:text-[#F2F2EE] mb-4">
              {t.checkout.paymentMethod}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {paymentOptions.map((opt) => (
                <label
                  key={opt.id}
                  className={`radio-card ${paymentId === opt.id ? 'active' : ''}`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={opt.id}
                    checked={paymentId === opt.id}
                    onChange={() => setPaymentId(opt.id)}
                    className="accent-[#4A5240] dark:accent-[#C49B6E]"
                  />
                  <span className="text-sm font-medium text-[#222423] dark:text-[#F2F2EE]">
                    {opt.label}
                  </span>
                </label>
              ))}
            </div>
          </section>
        </div>

        <aside className="order-summary-card" aria-label={t.checkout.orderSummary}>
          <h2 className="font-editorial text-2xl font-semibold text-[#222423] dark:text-[#F2F2EE] pb-4 border-b border-[#222423]/8 dark:border-white/10">
            {t.checkout.orderSummary}
          </h2>

          <ul className="flex flex-col gap-3 py-4 border-b border-[#222423]/8 dark:border-white/10 max-h-[260px] overflow-y-auto">
            {cart.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-3 text-sm"
              >
                <div className="min-w-0">
                  <p className="font-medium text-[#222423] dark:text-[#F2F2EE] truncate">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#222423]/60 dark:text-[#A8A7A0]">
                    {item.quantity} × {formatPrice(item.price)}
                  </p>
                </div>
                <span className="font-semibold text-[#222423] dark:text-[#F2F2EE] shrink-0">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 py-4 border-b border-[#222423]/8 dark:border-white/10 text-sm">
            <div className="flex items-center justify-between text-[#222423]/75 dark:text-[#C8C7C0]">
              <span>{t.checkout.subtotal}</span>
              <span className="font-medium text-[#222423] dark:text-[#F2F2EE]">
                {formatPrice(subtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between text-[#222423]/75 dark:text-[#C8C7C0]">
              <span>{t.checkout.shippingCost}</span>
              <span className="font-medium text-[#222423] dark:text-[#F2F2EE]">
                {selectedShipping.cost === 0
                  ? t.checkout.freeWithPrice
                  : formatPrice(selectedShipping.cost)}
              </span>
            </div>
            <div className="flex items-center justify-between text-[#222423]/75 dark:text-[#C8C7C0]">
              <span>{t.checkout.tax}</span>
              <span className="font-medium text-[#222423] dark:text-[#F2F2EE]">
                {formatPrice(tax)}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between py-5">
            <span className="text-sm font-semibold text-[#222423] dark:text-[#F2F2EE]">
              {t.checkout.finalTotal}
            </span>
            <strong className="text-xl font-bold text-[#222423] dark:text-[#F2F2EE]">
              {formatPrice(total)}
            </strong>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-md bg-[#4A5240] hover:bg-[#3A4132] dark:bg-[#5D6750] dark:hover:bg-[#6A755B] text-[#F2F2EE] text-sm font-medium transition-colors cursor-pointer"
          >
            {t.checkout.payNow} {formatPrice(total)}
          </button>
        </aside>
      </form>
    </main>
  );
}

export default CheckoutPage;
