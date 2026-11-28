import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import WhyNow from "@/components/WhyNow";
import FeaturedResearch from "@/components/FeaturedResearch";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <WhyNow />
        <FeaturedResearch />
      </main>
      <Footer />
    </>
  );
}
