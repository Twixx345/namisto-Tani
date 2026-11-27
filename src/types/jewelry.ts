export type CategoryFilter =
  | 'Усі прикраси'
  | 'Сережки'
  | 'Кольє та ланцюжки'
  | 'Браслети'
  | 'Комплекти'
  | 'Брошки';

export type MaterialFilter =
  | 'Усі матеріали'
  | 'Медичний сплав'
  | 'Срібло 925'
  | 'Родіювання';

export type ProductBadge = 'Хіт' | 'Новинка';

export interface Product {
  id: string;
  name: string;
  category: Exclude<CategoryFilter, 'Усі прикраси'>;
  material: Exclude<MaterialFilter, 'Усі матеріали'>;
  composition: string;
  price: number;
  badge?: ProductBadge;
  image: string;
  description: string;
  careInstructions: string;
  dimensions: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type PaymentMethod = 'fop' | 'cod';

export interface OrderFormValues {
  fullName: string;
  phone: string;
  deliveryAddress: string;
  paymentMethod: PaymentMethod;
  confirmMessenger: boolean;
}

export interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  phone: string;
  deliveryAddress: string;
  paymentMethod: PaymentMethod;
  confirmMessenger: boolean;
  totalAmount: number;
  freeShipping: boolean;
  itemsCount: number;
}

export interface InstagramPost {
  id: string;
  image: string;
  alt: string;
  caption: string;
  url: string;
}
