import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';

function Navbar({ brandName, cartCount = 0, onOpenCart, isDark = false, onToggleTheme }) {
  const location = useLocation();
  const { lang, setLang, t } = useLanguage();

  const isHome = location.pathname === '/';
  const isProducts =
    location.pathname === '/products' ||
    location.pathname.startsWith('/product/');
  const isJournal = location.pathname.startsWith('/articles');
  const isContact = location.pathname === '/contact';

  return (
    <header className="sticky top-0 z-50 bg-[#F2F2EE]/85 dark:bg-[#141513]/85 backdrop-blur-md border-b border-[#222423]/10 dark:border-white/10 transition-colors">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-base font-bold uppercase tracking-[0.16em] text-[#222423] dark:text-[#F2F2EE]"
        >
          {brandName}
        </Link>

        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Main navigation"
        >
          <Link
            to="/"
            className={`relative py-1 text-sm font-medium transition-colors ${
              isHome
                ? 'text-[#222423] dark:text-[#F2F2EE] font-semibold'
                : 'text-[#222423]/65 dark:text-[#F2F2EE]/65 hover:text-[#222423] dark:hover:text-[#F2F2EE]'
            }`}
          >
            {t.nav.home}
            {isHome && (
              <span
                className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#9E7B56] dark:bg-[#C49B6E]"
                aria-hidden="true"
              />
            )}
          </Link>

          <Link
            to="/products"
            className={`relative py-1 text-sm font-medium transition-colors ${
              isProducts
                ? 'text-[#222423] dark:text-[#F2F2EE] font-semibold'
                : 'text-[#222423]/65 dark:text-[#F2F2EE]/65 hover:text-[#222423] dark:hover:text-[#F2F2EE]'
            }`}
          >
            {t.nav.catalog}
            {isProducts && (
              <span
                className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#9E7B56] dark:bg-[#C49B6E]"
                aria-hidden="true"
              />
            )}
          </Link>

          <Link
            to="/articles"
            className={`relative py-1 text-sm font-medium transition-colors ${
              isJournal
                ? 'text-[#222423] dark:text-[#F2F2EE] font-semibold'
                : 'text-[#222423]/65 dark:text-[#F2F2EE]/65 hover:text-[#222423] dark:hover:text-[#F2F2EE]'
            }`}
          >
            {t.nav.journal}
            {isJournal && (
              <span
                className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#9E7B56] dark:bg-[#C49B6E]"
                aria-hidden="true"
              />
            )}
          </Link>

          <Link
            to="/contact"
            className={`relative py-1 text-sm font-medium transition-colors ${
              isContact
                ? 'text-[#222423] dark:text-[#F2F2EE] font-semibold'
                : 'text-[#222423]/65 dark:text-[#F2F2EE]/65 hover:text-[#222423] dark:hover:text-[#F2F2EE]'
            }`}
          >
            {t.nav.contact}
            {isContact && (
              <span
                className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#9E7B56] dark:bg-[#C49B6E]"
                aria-hidden="true"
              />
            )}
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          {/* Dark Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="hairline-border inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#E5E4DE] dark:bg-[#1E201D] text-[#222423] dark:text-[#F2F2EE] hover:bg-[#dad8d0] dark:hover:bg-[#2a2d28] transition-colors cursor-pointer"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Light Mode' : 'Dark Mode'}
          >
            {isDark ? (
              <svg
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
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
            ) : (
              <svg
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
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            )}
          </button>

          {/* Language Switcher ID | EN */}
          <div
            className="hairline-border inline-flex items-center rounded-md bg-[#E5E4DE] dark:bg-[#1E201D] p-0.5"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang('id')}
              className={`px-2 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                lang === 'id'
                  ? 'bg-[#4A5240] dark:bg-[#C49B6E] text-[#F2F2EE] dark:text-[#141513]'
                  : 'text-[#222423]/70 dark:text-[#F2F2EE]/70 hover:text-[#222423] dark:hover:text-[#F2F2EE]'
              }`}
              aria-pressed={lang === 'id'}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#4A5240] dark:bg-[#C49B6E] text-[#F2F2EE] dark:text-[#141513]'
                  : 'text-[#222423]/70 dark:text-[#F2F2EE]/70 hover:text-[#222423] dark:hover:text-[#F2F2EE]'
              }`}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-[#4A5240] hover:bg-[#3A4132] dark:bg-[#5D6750] dark:hover:bg-[#6A755B] text-[#F2F2EE] text-sm font-medium transition-colors cursor-pointer"
            aria-label={`${t.nav.cartLabel}, ${cartCount} ${t.nav.items}`}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-[#E5E4DE]"
              aria-hidden="true"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span className="inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1 rounded bg-[#9E7B56] dark:bg-[#C49B6E] text-white dark:text-[#141513] text-xs font-bold leading-none">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
