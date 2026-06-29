import React from 'react';

const About: React.FC = () => {
  return (
    <div className="w-full min-h-screen selection:bg-primary/30">
      <div className="py-24 px-4 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold tracking-widest uppercase text-sm font-sans block mb-2">Our Story</span>
          <h1 className="text-5xl md:text-6xl font-display mb-6">About TMR Banquets</h1>
          <p className="text-xl text-muted font-sans max-w-3xl mx-auto">
            Crafting unforgettable celebrations since inception, TMR Banquets stands as the epitome of luxury hospitality in Hyderabad.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12 items-center">
          <div className="overflow-hidden">
            <img 
              src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=event%20preparation%20decorating%20venue&image_size=landscape_16_9" 
              alt="TMR Banquets team preparing an event"
              className="w-full h-96 object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl font-display mb-6">A Legacy of Excellence</h2>
            <p className="text-muted font-sans mb-4 leading-relaxed">
              Founded with a vision to redefine event spaces, TMR Banquets combines architectural grandeur with meticulous attention to detail. Our venue has been the backdrop for countless love stories, corporate milestones, and cherished family celebrations.
            </p>
            <p className="text-muted font-sans leading-relaxed">
              Every element, from our crystal chandeliers to our gourmet kitchens, is designed to create experiences that linger in memory forever.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="p-8">
            <div className="text-5xl font-display text-primary mb-2">700+</div>
            <div className="font-sans text-muted">Guest Capacity</div>
          </div>
          <div className="p-8">
            <div className="text-5xl font-display text-primary mb-2">500+</div>
            <div className="font-sans text-muted">Events Hosted</div>
          </div>
          <div className="p-8">
            <div className="text-5xl font-display text-primary mb-2">5+</div>
            <div className="font-sans text-muted">Years of Excellence</div>
          </div>
          <div className="p-8">
            <div className="text-5xl font-display text-primary mb-2">100%</div>
            <div className="font-sans text-muted">Client Satisfaction</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
