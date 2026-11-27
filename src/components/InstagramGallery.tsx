import { Instagram, ArrowUpRight } from 'lucide-react';
import { INSTAGRAM_POSTS } from '../data/products';
import { JewelryImage } from './JewelryImage';

export function InstagramGallery() {
  return (
    <section
      id="instagram"
      className="scroll-mt-24 sm:scroll-mt-28 bg-white py-10 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-6 sm:mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#0ABAB5] font-medium mb-1.5 sm:mb-2">
              Спільнота
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E2424] tracking-tight">
              Більше натхнення в{' '}
              <a
                href="https://www.instagram.com/namusto_tani/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0ABAB5] hover:text-[#089B96] transition-colors"
              >
                @namusto_tani
              </a>
            </h2>
          </div>

          <a
            href="https://www.instagram.com/namusto_tani/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-medium text-[#1E2424] hover:text-[#0ABAB5] transition-colors whitespace-nowrap shrink-0"
          >
            <Instagram className="w-4 h-4" strokeWidth={1.5} />
            <span>Перейти в профіль</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.5} />
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${post.caption} — Дивитись в Instagram`}
              className="group relative aspect-square bg-[#F8FAFA] border border-[#E5ECEC] overflow-hidden block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ABAB5]"
            >
              <JewelryImage
                src={post.image}
                alt={post.alt}
                fallbackLabel="@namusto_tani"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
              />

              <div className="absolute inset-0 bg-[#1E2424]/55 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col items-center justify-center p-3 sm:p-4 text-center text-white">
                <Instagram className="w-5 h-5 sm:w-6 sm:h-6 mb-2 text-white" strokeWidth={1.5} />
                <span className="text-[11px] sm:text-xs uppercase tracking-[0.12em] font-medium">
                  Дивитись в Instagram
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
