import { Header } from '@/components/header';
import Hero from '@/components/hero';
import { TrustSection } from '@/components/trust-section';
import { ProblemsSection } from '@/components/problems-section';
import { FeaturesSection } from '@/components/features-section';
import { ShowcaseCarousel } from '@/components/showcase-carousel';
import { GallerySection } from '@/components/gallery-section';
import { FAQSection } from '@/components/faq-section';
import { ContactForm } from '@/components/contact-form';
import { Footer } from '@/components/footer';

export default function Page() {
  return (
    <main className="relative bg-background text-foreground overflow-x-hidden">
      <Header />
      <Hero />
      {/* <TrustSection /> */}
      <ProblemsSection />
      <FeaturesSection />
      <ShowcaseCarousel />
      <GallerySection />
      <FAQSection />
      <ContactForm />
      <Footer />
    </main>
  );
}
