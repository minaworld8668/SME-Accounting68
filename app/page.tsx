import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import QuoteBand from "@/components/QuoteBand";
import WhyChooseUs from "@/components/WhyChooseUs";
import BuildingTrust from "@/components/BuildingTrust";
import Testimonials from "@/components/Testimonials";
import HowItWorks from "@/components/HowItWorks";
import Achievements from "@/components/Achievements";
import Blog from "@/components/Blog";
import CtaBanner from "@/components/CtaBanner";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import FloatingWidgets from "@/components/FloatingWidgets";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <QuoteBand />
        <WhyChooseUs />
        <BuildingTrust />
        <Testimonials />
        <HowItWorks />
        <Achievements />
        <Blog />
        <CtaBanner />
        <ContactForm />
      </main>
      <Footer />
      <FloatingWidgets />
    </>
  );
}
