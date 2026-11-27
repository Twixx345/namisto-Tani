import { useEffect, useRef, useState } from 'react';
import { Heart, Eye, ShoppingBag, Check, X } from 'lucide-react';
import {
  CategoryFilter,
  MaterialFilter,
  Product,
} from '../types/jewelry';
import { CATEGORIES, MATERIALS } from '../data/products';
import { formatPrice } from '../utils/formatPrice';
import { JewelryImage } from './JewelryImage';

interface CatalogProps {
  products: Product[];
  selectedCategory: CategoryFilter;
  selectedMaterial: MaterialFilter;
  searchQuery: string;
  wishlistIds: string[];
  onSelectCategory: (category: CategoryFilter) => void;
  onSelectMaterial: (material: MaterialFilter) => void;
  onClearSearch: () => void;
  onResetAllFilters: () => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export function Catalog({
  products,
  selectedCategory,
  selectedMaterial,
  searchQuery,
  wishlistIds,
  onSelectCategory,
  onSelectMaterial,
  onClearSearch,
  onResetAllFilters,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
}: CatalogProps) {
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [isGridVisible, setIsGridVisible] = useState(true);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    setIsGridVisible(false);
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setIsGridVisible(true);
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [selectedCategory, selectedMaterial]);

  const handleAddClick = (product: Product) => {
    onAddToCart(product);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((current) =>
        current === product.id ? null : current
      );
    }, 1300);
  };

  return (
    <section
      id="catalog"
      className="scroll-mt-24 sm:scroll-mt-28 bg-white py-10 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 mb-6 sm:mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#0ABAB5] font-medium mb-1.5 sm:mb-2">
              Колекція
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1E2424] tracking-tight">
              Каталог прикрас
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#5A6565] tabular-nums">
            Показано прикрас: <span className="font-medium text-[#1E2424]">{products.length}</span>
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Фільтр за категорією"
          className="flex items-center overflow-x-auto whitespace-nowrap gap-2 sm:gap-5 pb-2 border-b border-[#E5ECEC] mb-5 sm:mb-6"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category)}
                className={`px-3 py-2 sm:px-1 sm:py-2.5 text-xs sm:text-[13px] tracking-wide whitespace-nowrap shrink-0 border-b-2 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ABAB5] ${
                  isActive
                    ? 'border-[#0ABAB5] text-[#1E2424] font-semibold'
                    : 'border-transparent text-[#5A6565] hover:text-[#1E2424] font-normal'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Material Filter Controls + Active Search Indicator */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-6 sm:mb-10">
          <div
            role="group"
            aria-label="Фільтр за матеріалом"
            className="flex flex-wrap items-center gap-2"
          >
            {MATERIALS.map((material) => {
              const isActive = selectedMaterial === material;
              return (
                <button
                  key={material}
                  type="button"
                  onClick={() => onSelectMaterial(material)}
                  className={`px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs tracking-wide border rounded-sm whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ABAB5] ${
                    isActive
                      ? 'bg-[#0ABAB5] border-[#0ABAB5] text-white font-medium'
                      : 'bg-[#F8FAFA] border-[#E5ECEC] text-[#5A6565] hover:border-[#0ABAB5] hover:text-[#1E2424]'
                  }`}
                >
                  {material}
                </button>
              );
            })}
          </div>

          {searchQuery.trim().length > 0 && (
            <div className="flex items-center gap-2 text-xs text-[#5A6565]">
              <span>
                Пошук: <strong className="text-[#1E2424] font-medium">«{searchQuery}»</strong>
              </span>
              <button
                type="button"
                onClick={onClearSearch}
                className="inline-flex items-center gap-1 text-[#0ABAB5] hover:text-[#089B96] font-medium cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>Скинути</span>
              </button>
            </div>
          )}
        </div>

        {/* Product Grid with smooth category/material transition */}
        <div
          className={
            isGridVisible
              ? 'opacity-100 translate-y-0 transition-all duration-300 ease-out'
              : 'opacity-0 translate-y-2'
          }
        >
          {products.length === 0 ? (
            <div className="bg-[#F8FAFA] border border-[#E5ECEC] py-12 sm:py-16 px-4 sm:px-6 text-center">
              <p className="font-serif text-xl sm:text-2xl text-[#1E2424] mb-2">
                Прикрас за вашим запитом не знайдено
              </p>
              <p className="text-xs sm:text-sm text-[#5A6565] mb-6">
                Спробуйте змінити категорію, матеріал або очистити пошуковий запит.
              </p>
              <button
                type="button"
                onClick={onResetAllFilters}
                className="px-6 py-3 bg-[#0ABAB5] hover:bg-[#089B96] text-white text-xs font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                Показати усі прикраси
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {products.map((product) => {
              const isWishlisted = wishlistIds.includes(product.id);
              const isAdded = recentlyAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="group flex flex-col bg-white border border-[#E5ECEC] hover:border-[#D4AF37]/60 hover:shadow-sm transition-all duration-200"
                >
                  <div className="relative aspect-square bg-[#F8FAFA] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      aria-label={`Переглянути ${product.name}`}
                      className="w-full h-full block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0ABAB5]"
                    >
                      <JewelryImage
                        src={product.image}
                        alt={product.name}
                        fallbackLabel={product.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>

                    {product.badge && (
                      <span
                        className={`absolute top-2 left-2 px-1.5 py-0.5 text-[9px] sm:text-[10px] uppercase tracking-[0.12em] font-medium bg-white/90 border border-[#D4AF37]/40 ${
                          product.badge === 'Хіт'
                            ? 'text-[#1E2424]'
                            : 'text-[#089B96]'
                        }`}
                      >
                        {product.badge}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      aria-label={
                        isWishlisted
                          ? `Видалити ${product.name} з обраного`
                          : `Додати ${product.name} в обране`
                      }
                      className="absolute top-1.5 right-1.5 w-8 h-8 sm:w-9 sm:h-9 bg-white/90 hover:bg-white border border-[#E5ECEC] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ABAB5]"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors ${
                          isWishlisted
                            ? 'fill-[#0ABAB5] text-[#0ABAB5]'
                            : 'text-[#5A6565] hover:text-[#1E2424]'
                        }`}
                        strokeWidth={1.5}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      className="hidden sm:flex absolute inset-x-0 bottom-0 py-2.5 bg-white/95 border-t border-[#E5ECEC] items-center justify-center gap-1.5 text-[11px] uppercase tracking-[0.12em] font-medium text-[#1E2424] opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 hover:text-[#0ABAB5] cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>Швидкий перегляд</span>
                    </button>
                  </div>

                  <div className="p-2.5 sm:p-4 flex flex-col flex-1">
                    <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.1em] text-[#5A6565] mb-1 truncate">
                      {product.material}
                    </p>

                    <h3 className="font-serif text-sm sm:text-[18px] font-semibold text-[#1E2424] leading-snug line-clamp-2 min-h-[2.6em] mb-1.5 sm:mb-2">
                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        className="text-left hover:text-[#0ABAB5] transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
                      >
                        {product.name}
                      </button>
                    </h3>

                    <div className="mt-auto pt-1.5 sm:pt-2 flex flex-col gap-2 sm:gap-3">
                      <p className="text-sm sm:text-[15px] font-semibold text-[#1E2424] tabular-nums">
                        {formatPrice(product.price)}
                      </p>

                      <div className="flex items-center gap-1.5 sm:gap-2">
                        <button
                          type="button"
                          onClick={() => handleAddClick(product)}
                          className={`flex-1 py-2 sm:py-2.5 px-2 sm:px-3 text-xs font-medium uppercase tracking-[0.08em] sm:tracking-[0.12em] flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ABAB5] ${
                            isAdded
                              ? 'bg-[#1E2424] text-white'
                              : 'bg-[#0ABAB5] hover:bg-[#089B96] text-white'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5 shrink-0" strokeWidth={2} />
                              <span>Додано</span>
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                              <span>У кошик</span>
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => onQuickView(product)}
                          aria-label={`Швидкий перегляд ${product.name}`}
                          className="sm:hidden w-8 h-8 border border-[#E5ECEC] flex items-center justify-center text-[#5A6565] hover:text-[#0ABAB5] shrink-0 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
