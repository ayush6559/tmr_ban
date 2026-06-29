import React, { lazy, Suspense } from 'react';
import Hero from '../components/Hero';
import FeatureCard from '../components/ui/Card';
import MasonryGallery from '../components/MasonryGallery';
import ContactForm from '../components/ContactForm';

const TestimonialCarousel = lazy(() => import('../components/TestimonialCarousel'));

const TESTIMONIALS = [
  {
    id: '1',
    quote: 'Our wedding at TMR Banquets was an absolute dream come true. Every detail was handled with such elegance and care.',
    client: 'Priya & Rahul',
    eventType: 'Wedding Reception',
  },
  {
    id: '2',
    quote: 'The corporate gala we hosted here was flawless. The staff, the ambiance, everything exceeded our expectations.',
    client: 'TechVision Inc.',
    eventType: 'Corporate Event',
  },
];

const Home: React.FC = () => {
  const handleBookingRedirect = () => {
    document.getElementById('booking-pipeline')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full min-h-screen selection:bg-primary/30">
      <Hero
        title="Where Every Celebration Shines"
        subtitle="Exceptional architectural scale, bespoke dining access, and memories preserved for generations."
        mediaUrl="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=grand%20ballroom%20setup%20elegant%20event%20space&image_size=landscape_16_9"
        mediaType="image"
        primaryCta={{ text: 'Reserve Venue', onClick: handleBookingRedirect }}
        secondaryCta={{ text: 'Inquire via WhatsApp', url: 'https://wa.me/917416083848?text=I\'m%20interested%20in%20booking%20TMR%20Banquets' }}
      />

      {/* Venue Value Proposals */}
      <section className="py-24 px-4 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12" aria-label="Venue Highlights">
        <FeatureCard
          title="700 Guest Capacity"
          description="Expansive unobstructed structural configurations perfectly tailored for grand scale wedding events and galas."
        />
        <FeatureCard
          title="Gourmet Artistry"
          description="In-house elite culinary teams curating bespoke regional and international dining experiences."
        />
        <FeatureCard
          title="Valet Systems"
          description="Seamless premium white-glove logistics ensuring comfort from the exact moment your guests arrive."
        />
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-primary font-semibold tracking-widest uppercase text-sm font-sans block mb-2">Client Experiences</span>
            <h2 className="text-4xl md:text-5xl font-display">What Our Guests Say</h2>
          </div>
          <Suspense fallback={<div className="text-center py-12">Loading...</div>}>
            <TestimonialCarousel reviews={TESTIMONIALS} />
          </Suspense>
        </div>
      </section>

      {/* Social Display Intersection */}
      <section className="py-16 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
            <div>
              <span className="text-primary font-semibold tracking-widest uppercase text-sm font-sans block mb-2">Curated Moments</span>
              <h2 className="text-4xl md:text-5xl font-display font-medium">Experiential Gallery</h2>
            </div>
            <a href="/gallery" className="px-8 py-3.5 border border-primary text-primary hover:bg-primary hover:text-secondary transition-all duration-300 font-sans tracking-wide text-sm font-medium">
              View Extended Portfolio
            </a>
          </div>
          <MasonryGallery limit={6} />
        </div>
      </section>

      {/* Lead Generation Module */}
      <section id="booking-pipeline" className="py-24 max-w-3xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display mb-4">Initiate Consultation</h2>
          <p className="text-muted font-sans">Provide your core event details below to access pricing structures and schedule site walkthroughs.</p>
        </div>
        <ContactForm />
      </section>
    </div>
  );
};

export default Home;
