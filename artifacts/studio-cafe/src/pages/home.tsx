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

export default function Home() {
  return (
    <>
      <CustomCursor />
      <FloatingControls />
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <MenuSection />
        <GallerySection />
        <ReviewsSection />
        <VisitSection />
      </main>
      <Footer />
    </>
  );
}
