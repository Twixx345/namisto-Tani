import { MapPin, Truck, Clock, Phone, CreditCard } from 'lucide-react';

export function ShowroomInfo() {
  return (
    <section
      id="showroom"
      className="scroll-mt-24 sm:scroll-mt-28 bg-[#F8FAFA] border-t border-[#E5ECEC] py-10 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 sm:mb-12">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#0ABAB5] font-medium mb-1.5 sm:mb-2">
            Сервіс та локація
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E2424] tracking-tight">
            Шоурум та доставка
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 bg-white border border-[#D4AF37]/35 shadow-sm">
          {/* Column 1: Delivery & Payment */}
          <div className="p-5 sm:p-10 border-b lg:border-b-0 lg:border-r border-[#E5ECEC]">
            <div className="flex items-center gap-3 mb-5 sm:mb-6">
              <div className="w-10 h-10 bg-[#F8FAFA] border border-[#D4AF37]/40 flex items-center justify-center text-[#0ABAB5] shrink-0">
                <Truck className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1E2424]">
                Доставка по Україні та оплата
              </h3>
            </div>

            <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-[#5A6565] leading-relaxed">
              <p>
                <strong className="font-medium text-[#1E2424]">Нова Пошта:</strong>{' '}
                відправка щодня, термін доставки 1–3 дні у відділення, поштомат або кур’єром.
              </p>
              <p>
                <strong className="font-medium text-[#1E2424]">Укрпошта:</strong>{' '}
                доставка по всій Україні та за кордон за тарифами перевізника (3–5 днів).
              </p>
              <p>
                <strong className="font-medium text-[#1E2424]">Безкоштовна доставка:</strong>{' '}
                при замовленні на суму від 1 500 ₴.
              </p>
            </div>

            <div className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-[#E5ECEC] flex items-start gap-3">
              <CreditCard
                className="w-4 h-4 text-[#0ABAB5] shrink-0 mt-0.5"
                strokeWidth={1.5}
              />
              <p className="text-xs sm:text-[13px] text-[#5A6565] leading-relaxed">
                Доступний <strong className="font-medium text-[#1E2424]">накладений платіж</strong> із
                мінімальною передплатою 150 ₴ або повна оплата за реквізитами ФОП.
              </p>
            </div>
          </div>

          {/* Column 2: Offline Showroom */}
          <div className="p-5 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-5 sm:mb-6">
                <div className="w-10 h-10 bg-[#F8FAFA] border border-[#D4AF37]/40 flex items-center justify-center text-[#0ABAB5] shrink-0">
                  <MapPin className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1E2424]">
                  Офлайн-шоурум в Ірпені
                </h3>
              </div>

              <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm text-[#5A6565] leading-relaxed">
                <p className="text-sm sm:text-base font-medium text-[#1E2424]">
                  м. Ірпінь, вул. Киричека, 5
                </p>
                <p>
                  Запрошуємо на примірку прикрас у нашому затишному бутику. Допоможемо
                  підібрати ідеальний комплект до вашого образу або зібрати подарунковий бокс.
                </p>
              </div>
            </div>

            <div className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-[#E5ECEC] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-[13px] text-[#5A6565]">
              <div className="flex items-start gap-2.5">
                <Clock
                  className="w-4 h-4 text-[#0ABAB5] shrink-0 mt-0.5"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="font-medium text-[#1E2424]">Графік роботи</p>
                  <p>Пн–Сб: 10:00 – 19:00</p>
                  <p>Нд: 11:00 – 17:00</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone
                  className="w-4 h-4 text-[#0ABAB5] shrink-0 mt-0.5"
                  strokeWidth={1.5}
                />
                <div>
                  <p className="font-medium text-[#1E2424]">Контактний телефон</p>
                  <a
                    href="tel:+380931507590"
                    className="hover:text-[#0ABAB5] transition-colors tabular-nums"
                  >
                    +38 (093) 150-75-90
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
