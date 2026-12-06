import Hero from "@/components/Hero";
import FeaturedCollection from "@/components/FeaturedCollection";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import MotionProvider from "@/components/motion/MotionProvider";

export default function Home() {
  return (
    <MotionProvider>
    <div className="min-h-screen overflow-x-clip bg-[#F8F5EF]">
      <Hero />
      <FeaturedCollection />
      <WhyChooseUs/>
      <Testimonials/>
    </div>
    </MotionProvider>
  );
}
