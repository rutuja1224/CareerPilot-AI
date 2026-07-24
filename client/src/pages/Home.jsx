import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import TrustedCompanies from "../components/home/TrustedCompanies";
import Features from "../components/home/Features";
import HowItWorks from "../components/home/HowItWorks";
import Statistics from "../components/home/Statistics";
import CTA from "../components/home/CTA";
import Footer from "../components/layout/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustedCompanies />
      <Features />
      <HowItWorks />
      <Statistics />
      <CTA />
      <Footer />
    </>
  );
}

export default Home;