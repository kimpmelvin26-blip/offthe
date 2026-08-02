import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import Menu from "@/components/Menu";
import HowItWorks from "@/components/HowItWorks";
import Hours from "@/components/Hours";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Menu />
        <HowItWorks />
        <Hours />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
