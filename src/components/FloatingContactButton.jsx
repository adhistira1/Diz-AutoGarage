import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';

function FloatingContactButton() {
  const location = useLocation();
  const { t } = useLanguage();

  const showButton =
    location.pathname === '/' ||
    location.pathname === '/products' ||
    location.pathname.startsWith('/product/');

  if (!showButton) {
    return null;
  }

  return (
    <Link
      to="/contact"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={t.floatingContact}
      title={t.floatingContact}
      className="group fixed bottom-6 right-6 z-50 inline-flex items-center gap-0 hover:gap-2.5 px-3.5 py-3.5 rounded-full bg-[#4A5240] hover:bg-[#3A4132] dark:bg-[#5D6750] dark:hover:bg-[#6A755B] text-[#F2F2EE] border border-black/10 dark:border-white/15 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
    >
      <span className="relative inline-flex items-center justify-center shrink-0">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
          <path d="M12 17h.01" />
        </svg>
        <span
          className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#9E7B56]"
          aria-hidden="true"
        />
      </span>

      <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-medium tracking-wide opacity-0 group-hover:max-w-[140px] group-hover:opacity-100 transition-all duration-300">
        {t.floatingContact}
      </span>
    </Link>
  );
}

export default FloatingContactButton;
