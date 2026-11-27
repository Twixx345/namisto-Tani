import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';
import { scrollToSection } from '../utils/scrollToSection';
import { JewelryImage } from './JewelryImage';

export function Hero() {
  const scrollToCatalog = () => {
    scrollToSection('catalog');
  };

  return (
    <section className="bg-white border-b border-[#E5ECEC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-8">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#0ABAB5] font-medium mb-3 sm:mb-4">
              Бутик ювелірної біжутерії
            </p>

            <h1 className="font-serif text-2xl sm:text-5xl font-medium text-[#1E2424] leading-tight tracking-[-0.01em] text-balance mb-4 sm:mb-6">
              Витонченість у кожній деталі. Прикраси, що закохують з першого погляду
            </h1>

            <p className="text-sm sm:text-[17px] text-[#5A6565] leading-relaxed max-w-xl mb-6 sm:mb-8 font-light">
              Медичне золото, срібло 925 проби з родіюванням та люксова фурнітура
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToCatalog}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 py-3 px-6 sm:py-4 sm:px-8 bg-[#0ABAB5] hover:bg-[#089B96] text-white text-xs sm:text-[13px] font-medium uppercase tracking-[0.16em] rounded-none transition-colors shadow-sm cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0ABAB5]"
              >
                <span>Переглянути каталог</span>
                <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>

            <div className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-[#D4AF37]/30 flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 text-xs text-[#5A6565]">
              <span>Шоурум у м. Ірпінь</span>
              <span aria-hidden="true" className="text-[#D4AF37]">
                ·
              </span>
              <span>Фірмова коробочка у подарунок</span>
              <span aria-hidden="true" className="text-[#D4AF37]">
                ·
              </span>
              <span>Відправка по Україні щодня</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] sm:min-h-[400px] lg:min-h-[500px] bg-[#F8FAFA] border border-[#D4AF37]/30 p-2 sm:p-3">
              <div className="w-full h-full overflow-hidden">
                <JewelryImage
                  src={HERO_IMAGE}
                  alt="Колекція прикрас Намисто Тані: золотисті ланцюжки, перлинні сережки та каблучки на білому шовку"
                  fallbackLabel="Намисто Тані — Колекція"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
