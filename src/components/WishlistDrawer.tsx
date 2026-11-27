import { useEffect } from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Product } from '../types/jewelry';
import { formatPrice } from '../utils/formatPrice';
import { JewelryImage } from './JewelryImage';

interface WishlistDrawerProps {
  isOpen: boolean;
  products: Product[];
  onClose: () => void;
  onRemoveFromWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export function WishlistDrawer({
  isOpen,
  products,
  onClose,
  onRemoveFromWishlist,
  onAddToCart,
  onQuickView,
}: WishlistDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end bg-[#1E2424]/45 backdrop-blur-[2px] transition-opacity duration-300 ease-in-out ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      aria-label="Обрані прикраси"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-[#D4AF37]/30 transform transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#E5ECEC] flex items-center justify-between">
          <h2 className="font-serif text-2xl font-semibold text-[#1E2424]">
            Обране ({products.length})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрити список обраного"
            className="w-9 h-9 flex items-center justify-center text-[#5A6565] hover:text-[#1E2424] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {products.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 bg-[#F8FAFA] border border-[#D4AF37]/40 flex items-center justify-center text-[#0ABAB5] mb-4">
                <Heart className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <p className="font-serif text-2xl text-[#1E2424] mb-2">
                Список обраного порожній
              </p>
              <p className="text-xs sm:text-sm text-[#5A6565] max-w-xs mb-6">
                Натискайте на сердечко біля прикраси, щоб зберегти її для
                подальшого вибору.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 bg-[#0ABAB5] hover:bg-[#089B96] text-white text-xs font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer"
              >
                До каталогу
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E5ECEC]">
              {products.map((product) => (
                <li key={product.id} className="py-4 first:pt-0 flex gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onQuickView(product);
                    }}
                    className="w-20 h-20 bg-[#F8FAFA] border border-[#E5ECEC] shrink-0 overflow-hidden cursor-pointer"
                  >
                    <JewelryImage
                      src={product.image}
                      alt={product.name}
                      fallbackLabel={product.name}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.12em] text-[#5A6565]">
                          {product.material}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onQuickView(product);
                          }}
                          className="font-serif text-base font-semibold text-[#1E2424] hover:text-[#0ABAB5] leading-snug text-left cursor-pointer"
                        >
                          {product.name}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveFromWishlist(product.id)}
                        aria-label={`Видалити ${product.name} з обраного`}
                        className="p-1 text-[#5A6565] hover:text-red-600 transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-3 mt-3">
                      <span className="text-sm font-semibold text-[#1E2424] tabular-nums">
                        {formatPrice(product.price)}
                      </span>

                      <button
                        type="button"
                        onClick={() => onAddToCart(product)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#0ABAB5] hover:bg-[#089B96] text-white text-[11px] font-medium uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.75} />
                        <span>У кошик</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
