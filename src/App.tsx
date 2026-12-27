import { useCallback, useState } from 'react';
import { CUSTOMER_REVIEWS, type DeliveryAreaId, type ProductWeightId } from './data/catalog';
import { clampQuantity, getVariantById } from './utils/pricing';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrustStrip } from './components/TrustStrip';
import { ProductSelectionSection } from './components/ProductSelectionSection';
import { OriginSection } from './components/OriginSection';
import { FoodShowcaseSection } from './components/FoodShowcaseSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { DirectOrderSection } from './components/DirectOrderSection';
import { FaqAndFooter } from './components/FaqAndFooter';

export default function App() {
  const [selectedVariantId, setSelectedVariantId] = useState<ProductWeightId>('500g');
  const [quantity, setQuantity] = useState<number>(1);
  const [deliveryAreaId, setDeliveryAreaId] = useState<DeliveryAreaId>('inside_dhaka');

  const selectedVariant = getVariantById(selectedVariantId);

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

  const hasReviews = CUSTOMER_REVIEWS.length > 0;

  return (
    <div className="min-h-screen bg-[#FAF6ED] text-[#1C2B22]">
      <Navbar
        showProducts
        showOrigin
        showReviews={hasReviews}
        showFaq
        onScrollToOrder={handleScrollToOrder}
      />

      <main>
        <HeroSection onScrollToProducts={handleScrollToProducts} />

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

        <TestimonialsSection reviews={CUSTOMER_REVIEWS} />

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
    </div>
  );
}
