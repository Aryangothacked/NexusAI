import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import BentoFeatures from '@/components/BentoFeatures';
import Pricing from '@/components/Pricing';
import SocialProof from '@/components/SocialProof';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <BentoFeatures />
        <Pricing />
        <SocialProof />
      </main>
      <Footer />
    </>
  );
}
