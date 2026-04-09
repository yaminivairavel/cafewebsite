import { useState } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/sections/hero";
import { AboutSection } from "@/components/sections/about";
import { MenuSection } from "@/components/sections/menu";
import { GallerySection } from "@/components/sections/gallery";
import { ReviewsSection } from "@/components/sections/reviews";
import { VisitSection } from "@/components/sections/visit";
import { Footer } from "@/components/sections/footer";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { FloatingControls } from "@/components/ui/floating-controls";
import { ReserveModal } from "@/components/ui/reserve-modal";

export default function Home() {
  const [reserveOpen, setReserveOpen] = useState(false);

  return (
    <>
      <CustomCursor />
      <FloatingControls />
      <Navbar onReserve={() => setReserveOpen(true)} />
      <main>
        <Hero onReserve={() => setReserveOpen(true)} />
        <AboutSection />
        <MenuSection />
        <GallerySection />
        <ReviewsSection />
        <VisitSection onReserve={() => setReserveOpen(true)} />
      </main>
      <Footer />
      <ReserveModal isOpen={reserveOpen} onClose={() => setReserveOpen(false)} />
    </>
  );
}
