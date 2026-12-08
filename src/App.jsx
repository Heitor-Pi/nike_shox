import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SketchfabScene from './components/3d/SketchfabScene';
import Navbar from './components/Navbar';
import Hero3D from './components/Hero3D';
import ScrollytellingSection from './components/ScrollytellingSection';
import ExplodedViewSection from './components/ExplodedViewSection';
import CheckoutConfigurator from './components/CheckoutConfigurator';
import StickyBuyBar from './components/StickyBuyBar';
import CartDrawer from './components/CartDrawer';
import { PRODUCT } from './data/productData';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const mainRef = useRef(null);
  const scrollStateRef = useRef({ progress: 0 });

  const [activePhase, setActivePhase] = useState('hero');
  const [manualExploded, setManualExploded] = useState(false);
  const [hoverExploded, setHoverExploded] = useState(false);
  const [lightingMode, setLightingMode] = useState('studio');

  const [showStickyBar, setShowStickyBar] = useState(false);
  const [selectedSize, setSelectedSize] = useState(41);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: mainRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.6,
        onUpdate: (self) => {
          const p = self.progress;
          scrollStateRef.current.progress = p;
          setShowStickyBar(p > 0.14);

          if (p < 0.25) {
            setActivePhase('hero');
          } else if (p < 0.55) {
            setActivePhase('tech');
          } else if (p < 0.85) {
            setActivePhase('xray');
          } else {
            setActivePhase('configurator');
          }
        },
      });
    }, mainRef);

    return () => ctx.revert();
  }, []);

  // Reset hover explosion when leaving the X-Ray phase
  useEffect(() => {
    if (activePhase !== 'xray') {
      setHoverExploded(false);
    }
  }, [activePhase]);

  const isXrayPhase = activePhase === 'xray';
  const isConfiguratorPhase = activePhase === 'configurator';
  const exploded = isXrayPhase ? manualExploded || hoverExploded : false;

  const handleAddToCart = (size) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.size === size);
      if (existing) {
        return prev.map((item) =>
          item.size === size ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          sku: PRODUCT.sku,
          name: PRODUCT.name,
          edition: PRODUCT.edition,
          price: PRODUCT.price,
          size,
          qty: 1,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQty = (size, newQty) => {
    if (newQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.size !== size));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.size === size ? { ...item, qty: newQty } : item))
    );
  };

  const handleRemoveItem = (size) => {
    setCartItems((prev) => prev.filter((item) => item.size !== size));
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div
      ref={mainRef}
      className="relative min-h-screen bg-[#09090B] text-zinc-100"
    >
      {/* Fixed 3D Viewport (Sketchfab Viewer API: 0beeadabdb174cb6b1fd510c60c348c1) */}
      <SketchfabScene
        scrollStateRef={scrollStateRef}
        exploded={exploded}
        showHotspots={isXrayPhase && exploded}
        interactiveHover={isXrayPhase}
        onHoverChange={setHoverExploded}
        lightingMode={lightingMode}
        allowOrbit={isConfiguratorPhase}
      />

      {/* Top Navigation */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Editorial Scrollytelling Sections */}
      <main className="relative z-20">
        <Hero3D />
        <ScrollytellingSection />
        <ExplodedViewSection
          exploded={exploded}
          onToggleExploded={() => setManualExploded((prev) => !prev)}
          isHoveringModel={hoverExploded}
        />
        <CheckoutConfigurator
          selectedSize={selectedSize}
          onSelectSize={setSelectedSize}
          lightingMode={lightingMode}
          onChangeLightingMode={setLightingMode}
          onAddToCart={handleAddToCart}
        />
      </main>

      {/* Footer */}
      <footer className="relative z-20 border-t border-zinc-900 bg-[#09090B]/90 px-4 py-10 pb-28 sm:px-8">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-mono">
          <p>NIKE SHOX R4 // BLACK · METALLIC SILVER · MAX ORANGE</p>
          <p>FLAGSHIP DIGITAL EXPERIENCE • ENGENHARIA VISÍVEL</p>
        </div>
      </footer>

      {/* Growth Marketing Sticky Buy Bar */}
      <StickyBuyBar
        visible={showStickyBar}
        selectedSize={selectedSize}
        onSelectSize={setSelectedSize}
        onAddToCart={handleAddToCart}
      />

      {/* Functional Slide-Over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}
