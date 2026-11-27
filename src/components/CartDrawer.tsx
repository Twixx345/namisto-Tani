import { useEffect, useState, FormEvent } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowLeft,
  CheckCircle2,
  Gift,
} from 'lucide-react';
import {
  CartItem,
  OrderConfirmation,
  OrderFormValues,
  PaymentMethod,
} from '../types/jewelry';
import { FREE_SHIPPING_THRESHOLD, formatPrice } from '../utils/formatPrice';
import { JewelryImage } from './JewelryImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

type DrawerStep = 'cart' | 'checkout' | 'confirmed';

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [formValues, setFormValues] = useState<OrderFormValues>({
    fullName: '',
    phone: '',
    deliveryAddress: '',
    paymentMethod: 'fop',
    confirmMessenger: true,
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(
    null
  );

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );
  const shippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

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

  useEffect(() => {
    if (items.length > 0 && step === 'confirmed') {
      setStep('cart');
      setConfirmation(null);
    }
  }, [items.length, step]);

  const handleCloseDrawer = () => {
    if (step === 'confirmed') {
      window.setTimeout(() => {
        setStep('cart');
        setConfirmation(null);
      }, 350);
    }
    onClose();
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const fullName = formValues.fullName.trim();
    const phone = formValues.phone.trim();
    const deliveryAddress = formValues.deliveryAddress.trim();

    if (fullName.length < 2) {
      setFormError('Будь ласка, вкажіть ваше ім’я та прізвище.');
      return;
    }

    const digitsCount = phone.replace(/\D/g, '').length;
    if (digitsCount < 9) {
      setFormError('Будь ласка, вкажіть коректний номер телефону.');
      return;
    }

    if (deliveryAddress.length < 4) {
      setFormError(
        'Будь ласка, вкажіть місто та відділення Нової Пошти або Укрпошти.'
      );
      return;
    }

    const orderNum = `NT-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmation({
      orderNumber: orderNum,
      customerName: fullName,
      phone,
      deliveryAddress,
      paymentMethod: formValues.paymentMethod,
      confirmMessenger: formValues.confirmMessenger,
      totalAmount: subtotal,
      freeShipping: subtotal >= FREE_SHIPPING_THRESHOLD,
      itemsCount: totalCount,
    });
    onClearCart();
    setStep('confirmed');
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex justify-end bg-[#1E2424]/45 backdrop-blur-[2px] transition-opacity duration-300 ease-in-out ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      aria-label="Кошик покупок"
      onClick={handleCloseDrawer}
    >
      <div
        className={`w-full max-w-md bg-white h-full flex flex-col shadow-2xl border-l border-[#D4AF37]/30 transform transition-transform duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-[#E5ECEC] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Назад до кошика"
                className="p-1 -ml-1 text-[#5A6565] hover:text-[#1E2424] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
              </button>
            )}
            <h2 className="font-serif text-2xl font-semibold text-[#1E2424]">
              {step === 'cart' && `Кошик (${totalCount})`}
              {step === 'checkout' && 'Оформлення замовлення'}
              {step === 'confirmed' && 'Замовлення прийнято'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Закрити кошик"
            className="w-9 h-9 flex items-center justify-center text-[#5A6565] hover:text-[#1E2424] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ABAB5]"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Free Shipping Progress Bar (visible in cart & checkout when items exist) */}
        {step !== 'confirmed' && items.length > 0 && (
          <div className="px-6 py-3.5 bg-[#F8FAFA] border-b border-[#E5ECEC]">
            <div className="flex items-center justify-between text-xs mb-2">
              {remainingForFreeShipping > 0 ? (
                <span className="text-[#5A6565]">
                  Додайте ще на{' '}
                  <strong className="font-semibold text-[#1E2424] tabular-nums">
                    {formatPrice(remainingForFreeShipping)}
                  </strong>{' '}
                  для безкоштовної доставки
                </span>
              ) : (
                <span className="text-[#089B96] font-medium flex items-center gap-1.5">
                  <Gift className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>Вітаємо! Вам доступна безкоштовна доставка</span>
                </span>
              )}
            </div>
            <div className="w-full h-1.5 bg-[#E5ECEC] overflow-hidden">
              <div
                className="h-full bg-[#0ABAB5] transition-all duration-300"
                style={{ width: `${shippingProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Step 1: Cart Items */}
        {step === 'cart' && (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-14 h-14 bg-[#F8FAFA] border border-[#D4AF37]/40 flex items-center justify-center text-[#0ABAB5] mb-4">
                    <ShoppingBag className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <p className="font-serif text-2xl text-[#1E2424] mb-2">
                    Ваш кошик порожній
                  </p>
                  <p className="text-xs sm:text-sm text-[#5A6565] max-w-xs mb-6">
                    Оберіть улюблені прикраси з нашої колекції — до кожного
                    замовлення додаємо фірмову коробочку.
                  </p>
                  <button
                    type="button"
                    onClick={handleCloseDrawer}
                    className="px-6 py-3 bg-[#0ABAB5] hover:bg-[#089B96] text-white text-xs font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer"
                  >
                    Перейти до каталогу
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#E5ECEC]">
                  {items.map(({ product, quantity }) => (
                    <li key={product.id} className="py-4 first:pt-0 flex gap-4">
                      <div className="w-20 h-20 bg-[#F8FAFA] border border-[#E5ECEC] shrink-0 overflow-hidden">
                        <JewelryImage
                          src={product.image}
                          alt={product.name}
                          fallbackLabel={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.12em] text-[#5A6565]">
                              {product.material}
                            </p>
                            <h3 className="font-serif text-base font-semibold text-[#1E2424] leading-snug">
                              {product.name}
                            </h3>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(product.id)}
                            aria-label={`Видалити ${product.name}`}
                            className="p-1 text-[#5A6565] hover:text-red-600 transition-colors cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                          </button>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="inline-flex items-center border border-[#E5ECEC]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(product.id, -1)}
                              aria-label="Зменшити кількість"
                              className="w-8 h-8 flex items-center justify-center text-[#1E2424] hover:bg-[#F8FAFA] transition-colors cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" strokeWidth={1.75} />
                            </button>
                            <span className="w-8 text-center text-xs font-medium tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(product.id, 1)}
                              aria-label="Збільшити кількість"
                              className="w-8 h-8 flex items-center justify-center text-[#1E2424] hover:bg-[#F8FAFA] transition-colors cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" strokeWidth={1.75} />
                            </button>
                          </div>

                          <p className="text-sm font-semibold text-[#1E2424] tabular-nums">
                            {formatPrice(product.price * quantity)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="px-4 sm:px-6 py-4 sm:py-5 border-t border-[#E5ECEC] bg-[#F8FAFA]">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs text-[#5A6565]">
                    Подарункове пакування
                  </span>
                  <span className="text-xs font-medium text-[#089B96]">
                    У подарунок
                  </span>
                </div>
                <div className="flex items-center justify-between mb-4 sm:mb-5">
                  <span className="text-sm font-medium text-[#1E2424]">
                    Разом до сплати
                  </span>
                  <span className="font-serif text-2xl font-semibold text-[#1E2424] tabular-nums">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full py-4 px-6 bg-[#0ABAB5] hover:bg-[#089B96] text-white text-xs font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ABAB5]"
                >
                  Оформити замовлення
                </button>
              </div>
            )}
          </>
        )}

        {/* Step 2: Checkout Form */}
        {step === 'checkout' && (
          <form
            onSubmit={handleCheckoutSubmit}
            className="flex-1 flex flex-col overflow-hidden"
          >
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5 space-y-4 sm:space-y-5">
              {formError && (
                <div
                  role="alert"
                  className="p-3 bg-red-50 border border-red-200 text-xs text-red-700"
                >
                  {formError}
                </div>
              )}

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-medium text-[#1E2424] mb-1.5"
                >
                  Ім’я та Прізвище *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={formValues.fullName}
                  onChange={(e) =>
                    setFormValues((prev) => ({
                      ...prev,
                      fullName: e.target.value,
                    }))
                  }
                  placeholder="Наприклад: Олена Коваленко"
                  className="w-full px-3.5 py-3 text-sm border border-[#E5ECEC] focus:border-[#0ABAB5] focus:outline-none bg-white text-[#1E2424]"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-xs font-medium text-[#1E2424] mb-1.5"
                >
                  Номер телефону *
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={formValues.phone}
                  onChange={(e) =>
                    setFormValues((prev) => ({
                      ...prev,
                      phone: e.target.value,
                    }))
                  }
                  placeholder="+38 (093) 123-45-67"
                  className="w-full px-3.5 py-3 text-sm border border-[#E5ECEC] focus:border-[#0ABAB5] focus:outline-none bg-white text-[#1E2424] tabular-nums"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-address"
                  className="block text-xs font-medium text-[#1E2424] mb-1.5"
                >
                  Місто та відділення Нової Пошти / Укрпошти *
                </label>
                <textarea
                  id="checkout-address"
                  rows={2}
                  required
                  value={formValues.deliveryAddress}
                  onChange={(e) =>
                    setFormValues((prev) => ({
                      ...prev,
                      deliveryAddress: e.target.value,
                    }))
                  }
                  placeholder="м. Київ, Нова Пошта №12"
                  className="w-full px-3.5 py-3 text-sm border border-[#E5ECEC] focus:border-[#0ABAB5] focus:outline-none bg-white text-[#1E2424] resize-none"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-[#1E2424] mb-2">
                  Спосіб оплати
                </span>
                <div className="space-y-2">
                  {(
                    [
                      {
                        value: 'fop',
                        title: 'Оплата на рахунок ФОП',
                        note: 'Без додаткових комісій перевізника',
                      },
                      {
                        value: 'cod',
                        title: 'Накладений платіж',
                        note: 'З мінімальною передплатою 150 ₴',
                      },
                    ] as { value: PaymentMethod; title: string; note: string }[]
                  ).map((option) => (
                    <label
                      key={option.value}
                      className={`flex items-start gap-3 p-3.5 border cursor-pointer transition-colors ${
                        formValues.paymentMethod === option.value
                          ? 'border-[#0ABAB5] bg-[#F8FAFA]'
                          : 'border-[#E5ECEC] hover:border-[#D4AF37]/60'
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={option.value}
                        checked={formValues.paymentMethod === option.value}
                        onChange={() =>
                          setFormValues((prev) => ({
                            ...prev,
                            paymentMethod: option.value,
                          }))
                        }
                        className="mt-0.5 accent-[#0ABAB5]"
                      />
                      <div>
                        <p className="text-xs sm:text-[13px] font-medium text-[#1E2424]">
                          {option.title}
                        </p>
                        <p className="text-[11px] text-[#5A6565]">
                          {option.note}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <label className="flex items-start gap-2.5 cursor-pointer py-1">
                <input
                  type="checkbox"
                  checked={formValues.confirmMessenger}
                  onChange={(e) =>
                    setFormValues((prev) => ({
                      ...prev,
                      confirmMessenger: e.target.checked,
                    }))
                  }
                  className="mt-0.5 accent-[#0ABAB5] w-4 h-4"
                />
                <span className="text-xs text-[#5A6565] leading-snug">
                  Підтвердити замовлення через Instagram Direct / Viber
                </span>
              </label>
            </div>

            <div className="px-4 sm:px-6 py-4 sm:py-5 border-t border-[#E5ECEC] bg-[#F8FAFA]">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-[#5A6565]">
                  Сума замовлення ({totalCount} шт.)
                </span>
                <span className="font-serif text-xl font-semibold text-[#1E2424] tabular-nums">
                  {formatPrice(subtotal)}
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 bg-[#0ABAB5] hover:bg-[#089B96] text-white text-xs font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0ABAB5]"
              >
                Оформити замовлення
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Order Confirmation Screen */}
        {step === 'confirmed' && confirmation && (
          <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col justify-between">
            <div className="text-center">
              <div className="w-14 h-14 mx-auto mb-5 bg-[#F8FAFA] border border-[#0ABAB5]/40 flex items-center justify-center text-[#0ABAB5]">
                <CheckCircle2 className="w-7 h-7" strokeWidth={1.5} />
              </div>

              <p className="text-[11px] uppercase tracking-[0.18em] text-[#0ABAB5] font-medium mb-2 tabular-nums">
                Замовлення #{confirmation.orderNumber}
              </p>

              <h3 className="font-serif text-3xl font-semibold text-[#1E2424] mb-3">
                Дякуємо за замовлення!
              </h3>

              <p className="text-xs sm:text-[13px] text-[#5A6565] leading-relaxed mb-8">
                {confirmation.confirmMessenger
                  ? 'Наш менеджер незабаром зв’яжеться з вами в Instagram Direct або Viber для підтвердження та відправить живі фото прикрас.'
                  : 'Ми вже почали готувати ваші прикраси та фірмове пакування до відправки.'}
              </p>

              <div className="bg-[#F8FAFA] border border-[#E5ECEC] p-5 text-left space-y-3 text-xs">
                <div className="flex justify-between gap-4">
                  <span className="text-[#5A6565]">Отримувач</span>
                  <span className="font-medium text-[#1E2424] text-right">
                    {confirmation.customerName}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#5A6565]">Телефон</span>
                  <span className="font-medium text-[#1E2424] tabular-nums text-right">
                    {confirmation.phone}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#5A6565]">Доставка</span>
                  <span className="font-medium text-[#1E2424] text-right">
                    {confirmation.deliveryAddress}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#5A6565]">Оплата</span>
                  <span className="font-medium text-[#1E2424] text-right">
                    {confirmation.paymentMethod === 'fop'
                      ? 'На рахунок ФОП'
                      : 'Накладений платіж'}
                  </span>
                </div>
                <div className="pt-3 border-t border-[#E5ECEC] flex justify-between gap-4">
                  <span className="text-[#1E2424] font-medium">
                    Разом ({confirmation.itemsCount} шт.)
                  </span>
                  <span className="font-serif text-lg font-semibold text-[#1E2424] tabular-nums">
                    {formatPrice(confirmation.totalAmount)}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCloseDrawer}
              className="mt-8 w-full py-3.5 px-6 bg-[#1E2424] hover:bg-[#0ABAB5] text-white text-xs font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer"
            >
              Повернутись до покупок
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
