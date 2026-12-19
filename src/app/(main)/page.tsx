import BecomeSellerCta from "@/components/Home/BecomeSellerCta";
import CustomerReviews from "@/components/Home/CustomerReviews";
import FeaturedCreators from "@/components/Home/FeaturedCreators";
import FeaturedProducts from "@/components/Home/FeaturedProducts";
import Hero from "@/components/Home/Hero";
import HowItWorks from "@/components/Home/HowItWorks";
import TrendingProducts from "@/components/Home/TrendingProducts";
import WhyChoosePixelMart from "@/components/Home/WhyChoosePixelMart";


export default function Home() {
  return (
    <div>
      <Hero />
      <FeaturedProducts />
      <TrendingProducts />
      <FeaturedCreators />
      <WhyChoosePixelMart />
      <CustomerReviews />
      <HowItWorks />
      <BecomeSellerCta />
    </div>
  );
}
