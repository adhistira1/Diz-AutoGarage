import { Link } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';

function Footer() {
  const { t } = useLanguage();

  function handleScrollTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <footer
      id="footer"
      className="border-t border-black/8 bg-[#E5E4DE] mt-12"
    >
      <div className="max-w-[1200px] mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8">
          <div className="flex flex-col gap-3">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#222423]">
              Diz AUTOGARAGE
            </p>
            <p className="text-sm text-[#222423]/70 leading-relaxed max-w-xs">
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#222423]/60 mb-3">
              {t.footer.navigation}
            </h3>
            <ul className="flex flex-col gap-2">
              <li>
                <Link
                  to="/"
                  className="text-sm text-[#222423]/80 hover:text-[#4A5240] transition-colors"
                >
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="text-sm text-[#222423]/80 hover:text-[#4A5240] transition-colors"
                >
                  {t.nav.catalog}
                </Link>
              </li>
              <li>
                <Link
                  to="/articles"
                  className="text-sm text-[#222423]/80 hover:text-[#4A5240] transition-colors"
                >
                  {t.nav.journal}
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-sm text-[#222423]/80 hover:text-[#4A5240] transition-colors"
                >
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <Link
                  to="/cart"
                  className="text-sm text-[#222423]/80 hover:text-[#4A5240] transition-colors"
                >
                  {t.cart.title}
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between gap-4">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-[#222423]/60 mb-3">
                {t.footer.information}
              </h3>
              <p className="text-sm text-[#222423]/70 leading-relaxed">
                {t.footer.hours}
                <br />
                halo@dizautogarage.com
              </p>
            </div>

            <button
              type="button"
              onClick={handleScrollTop}
              className="hairline-border self-start inline-flex items-center gap-2 px-3.5 py-2 rounded-md bg-[#F2F2EE] hover:bg-white text-[#222423] text-xs font-medium transition-colors cursor-pointer"
            >
              <span>{t.footer.backToTop}</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="m18 15-6-6-6 6" />
              </svg>
            </button>
          </div>
        </div>

        <div className="pt-6 border-t border-black/8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#222423]/60">
          <span>&copy; 2026 Diz AUTOGARAGE</span>
          <span>{t.footer.edition}</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
