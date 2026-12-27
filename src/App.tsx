import { useCallback, useState } from 'react';
import { type DeliveryAreaId, type ProductWeightId } from './data/catalog';
import { clampQuantity, getDeliveryAreaById, getVariantById } from './utils/pricing';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustStrip } from './components/TrustStrip';
import { ProductSelectionSection } from './components/ProductSelectionSection';
import { OriginSection } from './components/OriginSection';
import { FoodShowcaseSection } from './components/FoodShowcaseSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { DirectOrderSection } from './components/DirectOrderSection';
import { FaqAndFooter } from './components/FaqAndFooter';
import { CartDrawer } from './components/CartDrawer';
import { MobileStickyBar } from './components/MobileStickyBar';

export default function App() {
  const [selectedVariantId, setSelectedVariantId] = useState<ProductWeightId>('500g');
  const [quantity, setQuantity] = useState<number>(1);
  const [deliveryAreaId, setDeliveryAreaId] = useState<DeliveryAreaId>('inside_dhaka');
  const [cartOpen, setCartOpen] = useState(false);

  const selectedVariant = getVariantById(selectedVariantId);
  const deliveryArea = getDeliveryAreaById(deliveryAreaId);

  const handleQuantityChange = useCallback((next: number) => {
    setQuantity(clampQuantity(next));
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleScrollToOrder = useCallback(() => scrollToSection('order'), [scrollToSection]);
  const handleScrollToProducts = useCallback(() => scrollToSection('products'), [scrollToSection]);

  return (
    <div className="min-h-screen bg-[#FAF6ED] text-[#1C2B22]">
      <Navbar
        cartCount={quantity}
        onOpenCart={() => setCartOpen(true)}
        onScrollToOrder={handleScrollToOrder}
      />

      <main>
        <HeroSection
          selectedVariant={selectedVariant}
          onScrollToOrder={handleScrollToOrder}
          onScrollToProducts={handleScrollToProducts}
        />

        <TrustStrip />

        <ProductSelectionSection
          selectedVariant={selectedVariant}
          quantity={quantity}
          onSelectVariant={setSelectedVariantId}
          onQuantityChange={handleQuantityChange}
          onProceedToOrder={handleScrollToOrder}
        />

        <OriginSection />

        <FoodShowcaseSection />

        <TestimonialsSection />

        <DirectOrderSection
          selectedVariant={selectedVariant}
          quantity={quantity}
          deliveryAreaId={deliveryAreaId}
          onSelectVariant={setSelectedVariantId}
          onQuantityChange={handleQuantityChange}
          onSelectDeliveryArea={setDeliveryAreaId}
        />
      </main>

      <FaqAndFooter />

      <CartDrawer
        open={cartOpen}
        selectedVariant={selectedVariant}
        quantity={quantity}
        deliveryArea={deliveryArea}
        onClose={() => setCartOpen(false)}
        onQuantityChange={handleQuantityChange}
        onProceedToOrder={handleScrollToOrder}
      />

      <MobileStickyBar
        selectedVariant={selectedVariant}
        quantity={quantity}
        onScrollToOrder={handleScrollToOrder}
      />
    </div>
  );
}
