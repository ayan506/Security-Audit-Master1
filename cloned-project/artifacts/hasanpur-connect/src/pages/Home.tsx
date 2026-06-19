import Layout from "@/components/layout/Layout";
import { Hero } from "@/components/home/Hero";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FeaturedSection } from "@/components/home/FeaturedSection";
import { CarouselSection } from "@/components/home/CarouselSection";
import { WebdevSection } from "@/components/home/WebdevSection";
import { useMetaTags } from "@/hooks/use-meta-tags";

export default function Home() {
  useMetaTags({
    title: "Hasanpur Connect — Discover Local Businesses in Hasanpur, UP",
    description: "Find the best local businesses, services, restaurants, doctors, and more in Hasanpur, Uttar Pradesh. Your trusted local business directory.",
  });

  return (
    <Layout>
      <Hero />
      <CarouselSection />
      <CategoryGrid />
      <FeaturedSection />
      <WebdevSection />
    </Layout>
  );
}
