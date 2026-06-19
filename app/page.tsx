import { Hero } from "@/components/sections/hero";
import { Features } from "@/components/sections/features";
import { Collections } from "@/components/sections/collections";
import { FeaturedProducts } from "@/components/sections/featured-products";
import { Story } from "@/components/sections/story";
import { CustomOrders } from "@/components/sections/custom-orders";
import { Testimonials } from "@/components/sections/testimonials";
import { InstagramGallery } from "@/components/sections/instagram-gallery";
import { FinalCta } from "@/components/sections/final-cta";

// Home — seções na ordem definida no briefing.
export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <Collections />
      <FeaturedProducts />
      <Story />
      <CustomOrders />
      <Testimonials />
      <InstagramGallery />
      <FinalCta />
    </>
  );
}
