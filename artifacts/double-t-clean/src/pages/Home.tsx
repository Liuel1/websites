import Header from '../components/Header';
import Hero from '../components/Hero';
import StatsBar from '../components/StatsBar';
import ServicesGrid from '../components/ServicesGrid';
import HowItWorks from '../components/HowItWorks';
import WhyUs from '../components/WhyUs';
import Reviews from '../components/Reviews';
import QuoteForm from '../components/QuoteForm';
import Footer from '../components/Footer';
import FloatingCallButton from '../components/FloatingCallButton';

export default function Home() {
  return (
    <div className="min-h-[100dvh] flex flex-col w-full relative">
      <Header />
      <main className="flex-1">
        <Hero />
        <StatsBar />
        <ServicesGrid />
        <HowItWorks />
        <WhyUs />
        <Reviews />
        <QuoteForm />
      </main>
      <Footer />
      <FloatingCallButton />
    </div>
  );
}
