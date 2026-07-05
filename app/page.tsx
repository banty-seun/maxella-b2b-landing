import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import MarketingAgent from "./components/MarketingAgent";
import Features from "./components/Features";
import Products from "./components/Products";
import Industries from "./components/Industries";
import WhyMaxella from "./components/WhyMaxella";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f5ff]">
      <Nav />
      <Hero />
      <Stats />
      <MarketingAgent />
      <Features />
      <Products />
      <Industries />
      <WhyMaxella />
      <FinalCTA />
      <Footer />
    </main>
  );
}
