import { ShieldCheck, Gift, Video, Truck } from 'lucide-react';

const ADVANTAGES = [
  {
    icon: ShieldCheck,
    title: 'Гіпоалергенні матеріали',
    description:
      'Медичний сплав та срібло 925 з родіюванням не темніють та не викликають подразнень.',
  },
  {
    icon: Gift,
    title: 'Преміальне пакування',
    description:
      'Фірмова коробочка у подарунок до кожної прикраси — готове рішення для приємного сюрпризу.',
  },
  {
    icon: Video,
    title: 'Живі фото та відео',
    description:
      'Надішлемо детальний відеоогляд у Direct перед відправкою, щоб ви були впевнені у виборі.',
  },
  {
    icon: Truck,
    title: 'Швидка доставка',
    description:
      'Щоденна відправка Новою Поштою та Укрпоштою по всій Україні у надійному пакуванні.',
  },
];

export function Advantages() {
  return (
    <section
      id="advantages"
      className="scroll-mt-24 sm:scroll-mt-28 bg-[#F8FAFA] border-y border-[#E5ECEC] py-10 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 sm:mb-12">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#0ABAB5] font-medium mb-1.5 sm:mb-2">
            Чому обирають нас
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E2424] tracking-tight">
            Турбота у кожній прикрасі
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {ADVANTAGES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white border border-[#E5ECEC] p-5 sm:p-6 flex flex-col items-start"
              >
                <div className="w-11 h-11 border border-[#D4AF37]/40 bg-[#F8FAFA] flex items-center justify-center text-[#0ABAB5] mb-4 sm:mb-5">
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-xl font-semibold text-[#1E2424] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#5A6565] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
