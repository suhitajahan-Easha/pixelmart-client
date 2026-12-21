import BecomeSellerCta from "@/components/Home/BecomeSellerCta";
import CustomerReviews from "@/components/Home/CustomerReviews";
import FeaturedCreators from "@/components/Home/FeaturedCreators";
import FeaturedProducts from "@/components/Home/FeaturedProducts";
import Hero from "@/components/Home/Hero";
import HowItWorks from "@/components/Home/HowItWorks";
import MotionSection from "@/components/Home/MotionSection";
import TrendingProducts from "@/components/Home/TrendingProducts";
import WhyChoosePixelMart from "@/components/Home/WhyChoosePixelMart";


export default function Home() {
  return (
    <div>
      <Hero />
      <MotionSection>
        <FeaturedProducts />
      </MotionSection>
      <MotionSection>
        <TrendingProducts />
      </MotionSection>
      <MotionSection>
        <FeaturedCreators />
      </MotionSection>
      <MotionSection>
        <WhyChoosePixelMart />
      </MotionSection>
      <MotionSection>
        <CustomerReviews />
      </MotionSection>
      <MotionSection>
        <HowItWorks />
      </MotionSection>
      <MotionSection>
        <BecomeSellerCta />
      </MotionSection>
    </div>
  );
}
