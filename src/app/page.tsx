import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import AboutUs from "@/components/sections/AboutUs";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Services from "@/components/sections/Services";
import GalleryPreview from "@/components/sections/GalleryPreview";
import Vendors from "@/components/sections/Vendors";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="bg-gradient-to-b from-[#1A1A2E] via-[#3a3a60] to-[#555580]">
          <AboutUs />
          <WhyChooseUs />
          <Services />
          <GalleryPreview />
          <Vendors />
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
