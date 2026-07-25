import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Categories } from './components/Categories';
import { Specials } from './components/Specials';
import { MenuSection } from './components/MenuSection';
import { WhyUs } from './components/WhyUs';
import { Reviews } from './components/Reviews';
import { Gallery } from './components/Gallery';
import { Reservation } from './components/Reservation';
import { VisitUs } from './components/VisitUs';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { MeltingDivider } from './components/MeltingDivider';
import { MenuItem, CartItem } from './types';
import { ShoppingBag } from 'lucide-react';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const handleAddToCart = (item: MenuItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.item.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((i) => {
          if (i.item.id === itemId) {
            const newQty = i.quantity + delta;
            return newQty > 0 ? { ...i, quantity: newQty } : null;
          }
          return i;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((i) => i.item.id !== itemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, i) => acc + i.quantity, 0);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCategoryFromGrid = (catId: string) => {
    setSelectedCategory(catId);
    scrollToSection('full-menu');
  };

  return (
    <div className="min-h-screen bg-[#FFF8EE] text-[#1E1E1E] font-poppins selection:bg-[#FF5FA2] selection:text-white relative overflow-x-hidden">
      {/* Header Navbar */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenReservation={() => scrollToSection('reserve')}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero
          onExploreMenu={() => scrollToSection('full-menu')}
          onReserveTable={() => scrollToSection('reserve')}
        />

        <MeltingDivider fillColor="#FFFFFF" />

        {/* About Section */}
        <About />

        <MeltingDivider fillColor="#FFF8EE" flip />

        {/* Categories Section */}
        <Categories onSelectCategory={handleSelectCategoryFromGrid} />

        {/* Signature Specials Carousel */}
        <Specials
          onAddToCart={handleAddToCart}
          addedItemIds={cartItems.map((i) => i.item.id)}
        />

        {/* Full Interactive Menu */}
        <MenuSection
          onAddToCart={handleAddToCart}
          addedItemIds={cartItems.map((i) => i.item.id)}
          initialCategory={selectedCategory}
        />

        {/* Why People Love Cream Stop */}
        <WhyUs />

        {/* Customer Reviews */}
        <Reviews />

        {/* Pinterest Gallery */}
        <Gallery />

        {/* Reserve Your Table */}
        <Reservation />

        {/* Visit Us & Google Map */}
        <VisitUs onReserveTable={() => scrollToSection('reserve')} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Floating Cart Button for Mobile */}
      {totalCartCount > 0 && (
        <button
          onClick={() => setCartOpen(true)}
          className="fixed bottom-6 right-6 z-40 lg:hidden p-4 rounded-full bg-gradient-to-r from-[#FF5FA2] to-[#FF2E7E] text-white shadow-2xl flex items-center gap-2.5 animate-bounce hover:scale-105 active:scale-95 cursor-pointer"
          id="btn-floating-cart-mobile"
        >
          <ShoppingBag className="w-6 h-6" />
          <span className="font-outfit font-extrabold text-sm bg-white text-[#FF5FA2] w-6 h-6 rounded-full flex items-center justify-center">
            {totalCartCount}
          </span>
        </button>
      )}
    </div>
  );
}
