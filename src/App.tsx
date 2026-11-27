/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import {
  CartItem,
  CategoryFilter,
  MaterialFilter,
  Product,
} from './types/jewelry';
import { PRODUCTS } from './data/products';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Catalog } from './components/Catalog';
import { Advantages } from './components/Advantages';
import { InstagramGallery } from './components/InstagramGallery';
import { ShowroomInfo } from './components/ShowroomInfo';
import { Footer } from './components/Footer';
import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';

const CART_STORAGE_KEY = 'namusto_tani_cart_v1';
const WISHLIST_STORAGE_KEY = 'namusto_tani_wishlist_v1';

export default function App() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('Усі прикраси');
  const [selectedMaterial, setSelectedMaterial] =
    useState<MaterialFilter>('Усі матеріали');
  const [searchQuery, setSearchQuery] = useState('');

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { id: string; quantity: number }[];
        return parsed
          .map((entry) => {
            const product = PRODUCTS.find((p) => p.id === entry.id);
            if (!product || entry.quantity < 1) return null;
            return { product, quantity: entry.quantity };
          })
          .filter((item): item is CartItem => item !== null);
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as string[];
        return parsed.filter((id) => PRODUCTS.some((p) => p.id === id));
      }
    } catch {
      // Ignore storage read errors
    }
    return [];
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );

  useEffect(() => {
    try {
      const compact = cart.map((item) => ({
        id: item.product.id,
        quantity: item.quantity,
      }));
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage write errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        WISHLIST_STORAGE_KEY,
        JSON.stringify(wishlistIds)
      );
    } catch {
      // Ignore storage write errors
    }
  }, [wishlistIds]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === 'Усі прикраси' ||
        product.category === selectedCategory;
      const matchesMaterial =
        selectedMaterial === 'Усі матеріали' ||
        product.material === selectedMaterial;
      const matchesSearch =
        query.length === 0 ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.material.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);

      return matchesCategory && matchesMaterial && matchesSearch;
    });
  }, [selectedCategory, selectedMaterial, searchQuery]);

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((p) => wishlistIds.includes(p.id)),
    [wishlistIds]
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleAddToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleResetFilters = () => {
    setSelectedCategory('Усі прикраси');
    setSelectedMaterial('Усі матеріали');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden flex flex-col bg-white text-[#1E2424]">
      <Header
        cartCount={cartCount}
        wishlistCount={wishlistIds.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
      />

      <main className="flex-1 w-full">
        <Hero />

        <Catalog
          products={filteredProducts}
          selectedCategory={selectedCategory}
          selectedMaterial={selectedMaterial}
          searchQuery={searchQuery}
          wishlistIds={wishlistIds}
          onSelectCategory={setSelectedCategory}
          onSelectMaterial={setSelectedMaterial}
          onClearSearch={() => setSearchQuery('')}
          onResetAllFilters={handleResetFilters}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={handleAddToCart}
          onQuickView={setQuickViewProduct}
        />

        <Advantages />

        <InstagramGallery />

        <ShowroomInfo />
      </main>

      <Footer />

      <QuickViewModal
        product={quickViewProduct}
        isWishlisted={
          quickViewProduct
            ? wishlistIds.includes(quickViewProduct.id)
            : false
        }
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onClearCart={handleClearCart}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        products={wishlistProducts}
        onClose={() => setIsWishlistOpen(false)}
        onRemoveFromWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onQuickView={setQuickViewProduct}
      />
    </div>
  );
}
