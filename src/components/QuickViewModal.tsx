import { useEffect, useState } from 'react';
import { X, Heart, ShoppingBag, Check, Sparkles } from 'lucide-react';
import { Product } from '../types/jewelry';
import { formatPrice } from '../utils/formatPrice';
import { JewelryImage } from './JewelryImage';

interface QuickViewModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
}

export function QuickViewModal({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist,
}: QuickViewModalProps) {
  const [justAdded, setJustAdded] = useState(false);
  const [lastProduct, setLastProduct] = useState<Product | null>(product);

  useEffect(() => {
    setJustAdded(false);
    if (product) {
      setLastProduct(product);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  const isOpen = Boolean(product);
  const activeProduct = product ?? lastProduct;

  const handleAdd = () => {
    if (!activeProduct) return;
    onAddToCart(activeProduct);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#1E2424]/50 backdrop-blur-[2px] transition-opacity duration-300 ease-in-out ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      aria-labelledby="quick-view-title"
      onClick={onClose}
    >
      <div
        className={`relative w-full max-w-md md:max-w-4xl bg-white border border-[#D4AF37]/40 shadow-xl max-h-[90vh] overflow-y-auto transition-all duration-300 ease-out ${
          isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {activeProduct && (
          <>
            <button
              type="button"
              onClick={onClose}
              aria-label="Закрити вікно перегляду"
              className="absolute top-3 right-3 z-10 w-10 h-10 bg-white/95 border border-[#E5ECEC] flex items-center justify-center text-[#1E2424] hover:text-[#0ABAB5] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ABAB5]"
            >
              <X className="w-5 h-5" strokeWidth={1.5} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-6 bg-[#F8FAFA] aspect-square md:aspect-auto md:min-h-[440px]">
            <JewelryImage
              src={activeProduct.image}
              alt={activeProduct.name}
              fallbackLabel={activeProduct.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="md:col-span-6 p-5 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-[#5A6565] mb-2">
                <span>{activeProduct.category}</span>
                {activeProduct.badge && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#0ABAB5] font-medium">
                      {activeProduct.badge}
                    </span>
                  </>
                )}
              </div>

              <h2
                id="quick-view-title"
                className="font-serif text-2xl sm:text-3xl font-semibold text-[#1E2424] leading-tight mb-3 pr-8"
              >
                {activeProduct.name}
              </h2>

              <p className="text-xl sm:text-2xl font-semibold text-[#1E2424] tabular-nums mb-5">
                {formatPrice(activeProduct.price)}
              </p>

              <p className="text-xs sm:text-[13px] text-[#5A6565] leading-relaxed mb-6">
                {activeProduct.description}
              </p>

              <div className="space-y-4 border-t border-[#E5ECEC] pt-5 mb-6">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#1E2424] font-semibold mb-1">
                    Склад та матеріали
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#5A6565]">
                    {activeProduct.composition}
                  </p>
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#1E2424] font-semibold mb-1">
                    Параметри
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#5A6565]">
                    {activeProduct.dimensions}
                  </p>
                </div>

                <div className="bg-[#F8FAFA] border border-[#E5ECEC] p-3.5">
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#089B96] font-semibold mb-1 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>Рекомендації по догляду</span>
                  </p>
                  <p className="text-xs text-[#5A6565] leading-relaxed">
                    {activeProduct.careInstructions}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 py-3.5 px-6 text-xs font-medium uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ABAB5] ${
                  justAdded
                    ? 'bg-[#1E2424] text-white'
                    : 'bg-[#0ABAB5] hover:bg-[#089B96] text-white'
                }`}
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4" strokeWidth={2} />
                    <span>Додано у кошик</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" strokeWidth={1.75} />
                    <span>Додати у кошик</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(activeProduct.id)}
                aria-label={
                  isWishlisted ? 'Видалити з обраного' : 'Додати в обране'
                }
                className="w-12 h-12 border border-[#E5ECEC] hover:border-[#0ABAB5] flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ABAB5]"
              >
                <Heart
                  className={`w-5 h-5 ${
                    isWishlisted
                      ? 'fill-[#0ABAB5] text-[#0ABAB5]'
                      : 'text-[#5A6565]'
                  }`}
                  strokeWidth={1.5}
                />
              </button>
            </div>
          </div>
        </div>
          </>
        )}
      </div>
    </div>
  );
}
