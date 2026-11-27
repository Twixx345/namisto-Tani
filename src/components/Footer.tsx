import { MouseEvent } from 'react';
import { Phone, Instagram, MessageCircle, MapPin } from 'lucide-react';
import { scrollToSection } from '../utils/scrollToSection';

export function Footer() {
  const handleAnchorClick = (
    e: MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    scrollToSection(sectionId);
  };

  return (
    <footer className="bg-white border-t border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
          <div className="md:col-span-5">
            <a
              href="#"
              onClick={(e) => handleAnchorClick(e, '')}
              className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.2em] text-[#1E2424] inline-block mb-3 sm:mb-4 hover:text-[#0ABAB5] transition-colors"
            >
              НАМИСТО ТАНІ
            </a>
            <p className="text-xs sm:text-[13px] text-[#5A6565] leading-relaxed max-w-sm">
              Бутик витонченої люксової біжутерії та срібла 925 проби. Обираємо
              найкращі гіпоалергенні матеріали, щоб кожна деталь підкреслювала вашу
              індивідуальність.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#1E2424] font-semibold mb-3 sm:mb-4">
              Навігація
            </p>
            <ul className="space-y-2.5 text-xs sm:text-[13px] text-[#5A6565]">
              <li>
                <a
                  href="#catalog"
                  onClick={(e) => handleAnchorClick(e, 'catalog')}
                  className="hover:text-[#0ABAB5] transition-colors"
                >
                  Каталог прикрас
                </a>
              </li>
              <li>
                <a
                  href="#advantages"
                  onClick={(e) => handleAnchorClick(e, 'advantages')}
                  className="hover:text-[#0ABAB5] transition-colors"
                >
                  Наші переваги
                </a>
              </li>
              <li>
                <a
                  href="#instagram"
                  onClick={(e) => handleAnchorClick(e, 'instagram')}
                  className="hover:text-[#0ABAB5] transition-colors"
                >
                  Instagram галерея
                </a>
              </li>
              <li>
                <a
                  href="#showroom"
                  onClick={(e) => handleAnchorClick(e, 'showroom')}
                  className="hover:text-[#0ABAB5] transition-colors"
                >
                  Шоурум та доставка
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#1E2424] font-semibold mb-3 sm:mb-4">
              Контакти та зв’язок
            </p>
            <div className="space-y-3 text-xs sm:text-[13px] text-[#5A6565]">
              <a
                href="tel:+380931507590"
                className="flex items-center gap-2.5 text-[#1E2424] font-medium hover:text-[#0ABAB5] transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#0ABAB5]" strokeWidth={1.5} />
                <span>+38 (093) 150-75-90</span>
              </a>

              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#0ABAB5] shrink-0" strokeWidth={1.5} />
                <span>м. Ірпінь, вул. Киричека, 5</span>
              </div>

              <p className="text-xs text-[#5A6565]">
                Графік: Пн–Сб 10:00–19:00 · Нд 11:00–17:00
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="https://www.instagram.com/namusto_tani/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#E5ECEC] hover:border-[#0ABAB5] text-xs font-medium text-[#1E2424] hover:text-[#0ABAB5] transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Instagram Direct</span>
                </a>

                <a
                  href="viber://chat?number=%2B380931507590"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#E5ECEC] hover:border-[#0ABAB5] text-xs font-medium text-[#1E2424] hover:text-[#0ABAB5] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>Viber</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 sm:mt-10 pt-6 border-t border-[#E5ECEC] flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 text-[11px] text-[#5A6565]">
          <p>© {new Date().getFullYear()} Намисто Тані. Усі права захищено.</p>
          <p>Доставка по всій Україні</p>
        </div>
      </div>
    </footer>
  );
}
