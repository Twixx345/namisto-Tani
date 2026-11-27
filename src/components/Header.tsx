import { useEffect, useState, MouseEvent } from 'react';
import {
  Search,
  Heart,
  ShoppingBag,
  Instagram,
  Menu,
  X,
  Phone,
  MapPin,
} from 'lucide-react';
import { scrollToSection } from '../utils/scrollToSection';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
}

const NAV_LINKS = [
  { href: '#catalog', label: 'Каталог' },
  { href: '#advantages', label: 'Переваги' },
  { href: '#instagram', label: 'Instagram' },
  { href: '#showroom', label: 'Шоурум та доставка' },
];

export function Header({
  cartCount,
  wishlistCount,
  searchQuery,
  onSearchChange,
  onOpenCart,
  onOpenWishlist,
}: HeaderProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string,
    closeMobile = false
  ) => {
    e.preventDefault();
    if (closeMobile && isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
    scrollToSection(href);
  };

  const handleSearchInput = (value: string) => {
    onSearchChange(value);
    if (value.trim().length > 0) {
      const catalogEl = document.getElementById('catalog');
      if (catalogEl) {
        const rect = catalogEl.getBoundingClientRect();
        if (rect.top > window.innerHeight * 0.65) {
          scrollToSection('catalog');
        }
      }
    }
  };

  return (
    <>
      <div
        id="site-sticky-header"
        className="sticky top-0 z-40 w-full max-w-full bg-white"
      >
        {showAnnouncement && (
          <div className="w-full bg-[#0ABAB5] text-white text-[11px] sm:text-xs tracking-wide px-8 py-1.5 sm:py-2 relative flex items-center justify-center text-center">
            <p className="font-normal leading-tight">
              Безкоштовна доставка при замовленні від 1500 ₴{' '}
              <span className="hidden sm:inline" aria-hidden="true">
                •
              </span>{' '}
              <span className="hidden sm:inline">
                Подарункове пакування до кожного замовлення
              </span>
            </p>
            <button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              aria-label="Закрити оголошення"
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-1 text-white/80 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" strokeWidth={1.75} />
            </button>
          </div>
        )}

        <header className="w-full max-w-full border-b border-[#D4AF37]/30 bg-white/95 backdrop-blur-sm">
          <div className="w-full max-w-7xl mx-auto px-3 md:px-6 lg:px-8 h-14 md:h-[72px] flex items-center justify-between gap-2 md:gap-8">
            <a
              href="#"
              onClick={(e) => handleNavClick(e, '', true)}
              className="font-serif text-base sm:text-lg md:text-2xl font-semibold tracking-wider md:tracking-[0.2em] text-[#1E2424] whitespace-nowrap shrink-0 hover:text-[#0ABAB5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ABAB5]"
            >
              НАМИСТО ТАНІ
            </a>

            <nav
              aria-label="Основна навігація"
              className="hidden md:flex items-center gap-6 lg:gap-8"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-[13px] font-medium tracking-wide text-[#5A6565] hover:text-[#1E2424] relative py-1 whitespace-nowrap shrink-0 transition-colors after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#0ABAB5] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ABAB5]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2.5 md:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsSearchOpen((prev) => !prev)}
                aria-label="Пошук прикрас"
                aria-expanded={isSearchOpen}
                className={`w-9 h-9 md:w-10 md:h-10 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ABAB5] ${
                  isSearchOpen || searchQuery
                    ? 'text-[#0ABAB5]'
                    : 'text-[#1E2424] hover:text-[#0ABAB5]'
                }`}
              >
                <Search className="w-[18px] h-[18px]" strokeWidth={1.5} />
              </button>

              <a
                href="https://www.instagram.com/namusto_tani/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Намисто Тані"
                className="hidden md:flex w-10 h-10 items-center justify-center text-[#1E2424] hover:text-[#0ABAB5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ABAB5]"
              >
                <Instagram className="w-[18px] h-[18px]" strokeWidth={1.5} />
              </a>

              <button
                type="button"
                onClick={onOpenWishlist}
                aria-label={`Обрані прикраси (${wishlistCount})`}
                className="relative w-9 h-9 md:w-10 md:h-10 flex items-center justify-center text-[#1E2424] hover:text-[#0ABAB5] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ABAB5]"
              >
                <Heart className="w-[18px] h-[18px]" strokeWidth={1.5} />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-0.5 min-w-[16px] h-4 px-1 bg-[#1E2424] text-white text-[10px] font-medium tabular-nums flex items-center justify-center rounded-sm">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenCart}
                aria-label={`Кошик (${cartCount})`}
                className="relative w-9 h-9 md:w-10 md:h-10 flex items-center justify-center text-[#1E2424] hover:text-[#0ABAB5] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ABAB5]"
              >
                <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.5} />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-0.5 min-w-[16px] h-4 px-1 bg-[#0ABAB5] text-white text-[10px] font-medium tabular-nums flex items-center justify-center rounded-sm">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                aria-label={isMobileMenuOpen ? 'Закрити меню' : 'Відкрити меню'}
                aria-expanded={isMobileMenuOpen}
                className="md:hidden w-9 h-9 flex items-center justify-center text-[#1E2424] hover:text-[#0ABAB5] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ABAB5]"
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" strokeWidth={1.5} />
                ) : (
                  <Menu className="w-5 h-5" strokeWidth={1.5} />
                )}
              </button>
            </div>
          </div>

          {isSearchOpen && (
            <div className="w-full border-t border-[#E5ECEC] bg-[#F8FAFA]">
              <div className="max-w-3xl mx-auto px-3 sm:px-6 py-3 flex items-center gap-2.5">
                <Search
                  className="w-4 h-4 text-[#5A6565] shrink-0"
                  strokeWidth={1.5}
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => handleSearchInput(e.target.value)}
                  placeholder="Пошук за назвою або матеріалом..."
                  aria-label="Пошук прикрас"
                  autoFocus
                  className="w-full min-w-0 bg-transparent text-sm text-[#1E2424] placeholder:text-[#5A6565]/70 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    className="text-xs text-[#5A6565] hover:text-[#1E2424] whitespace-nowrap shrink-0 px-2 py-1 cursor-pointer"
                  >
                    Очистити
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  aria-label="Закрити пошук"
                  className="p-1.5 text-[#5A6565] hover:text-[#1E2424] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          )}
        </header>
      </div>

      {/* Always-mounted Mobile Slide-Over Menu Drawer */}
      <div
        className={`md:hidden fixed inset-0 z-50 flex justify-end bg-[#1E2424]/45 backdrop-blur-[2px] transition-opacity duration-300 ease-in-out ${
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!isMobileMenuOpen}
        aria-label="Мобільне меню"
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <div
          className={`w-72 max-w-[85vw] h-full bg-white shadow-2xl border-l border-[#D4AF37]/30 flex flex-col justify-between transform transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div>
            <div className="px-5 py-4 border-b border-[#E5ECEC] flex items-center justify-between">
              <span className="font-serif text-lg font-semibold tracking-[0.16em] text-[#1E2424]">
                НАМИСТО ТАНІ
              </span>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Закрити меню"
                className="w-9 h-9 flex items-center justify-center text-[#5A6565] hover:text-[#1E2424] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav aria-label="Мобільна навігація" className="px-5 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, true)}
                  className="block py-3 text-sm font-medium text-[#1E2424] hover:text-[#0ABAB5] border-b border-[#F2F6F6] last:border-b-0 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="px-5 py-5 border-t border-[#E5ECEC] bg-[#F8FAFA] space-y-3 text-xs text-[#5A6565]">
            <a
              href="tel:+380931507590"
              className="flex items-center gap-2 text-[#1E2424] font-medium tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#0ABAB5]" strokeWidth={1.5} />
              <span>+38 (093) 150-75-90</span>
            </a>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#0ABAB5] shrink-0" strokeWidth={1.5} />
              <span>м. Ірпінь, вул. Киричека, 5</span>
            </div>
            <a
              href="https://www.instagram.com/namusto_tani/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="inline-flex items-center gap-2 pt-1 text-xs font-medium text-[#0ABAB5]"
            >
              <Instagram className="w-4 h-4" strokeWidth={1.5} />
              <span>@namusto_tani</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
