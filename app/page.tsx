import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import WhyAlureFlow from "@/components/sections/WhyAlureFlow";
import Problem from "@/components/sections/Problem";
import Solutions from "@/components/sections/Solutions";
import HowWeWork from "@/components/sections/HowWeWork";
import DashboardCenterpiece from "@/components/sections/DashboardCenterpiece";
import WhyCustomERP from "@/components/sections/WhyCustomERP";
import Industries from "@/components/sections/Industries";
import SuccessStory from "@/components/sections/SuccessStory";
import Portfolio from "@/components/sections/Portfolio";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <WhyAlureFlow />
        <Problem />
        <Solutions />
        <HowWeWork />
        <DashboardCenterpiece />
        <WhyCustomERP />
        <Industries />
        <SuccessStory />
        <Portfolio />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
