import Header from '../components/Header';
import Hero from '../components/Hero';
import SubjectsSection from '../components/SubjectsSection';
import StatsSection from '../components/StatsSection';
import PaymentSection from '../components/PaymentSection';
import WhyTrustSection from '../components/WhyTrustSection';
import ServicesSection from '../components/ServicesSection';
import GuaranteeSection from '../components/GuaranteeSection';
import PricingSection from '../components/PricingSection';
import TeamSection from '../components/TeamSection';
import LMSSection from '../components/LMSSection';
import QuoteSection from '../components/QuoteSection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <SubjectsSection />
      <StatsSection />
      <PaymentSection />
      <WhyTrustSection />
      <ServicesSection />
      <GuaranteeSection />
      <PricingSection />
      <TeamSection />
      <LMSSection />
      <QuoteSection />
      <CTASection />
      <Footer />
    </div>
  );
}

export default HomePage;
