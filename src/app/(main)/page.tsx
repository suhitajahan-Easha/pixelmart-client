import FeaturedCreators from "@/components/Home/FeaturedCreators";
import FeaturedProducts from "@/components/Home/FeaturedProducts";
import Hero from "@/components/Home/Hero";
import TrendingProducts from "@/components/Home/TrendingProducts";


export default function Home() {
  return (
    <div>
      <Hero />
      <FeaturedProducts />
      <TrendingProducts />
      <FeaturedCreators />
    </div>
  );
}
