import React from 'react';
import MasonryGallery from '../components/MasonryGallery';

const Gallery: React.FC = () => {
  return (
    <div className="w-full min-h-screen selection:bg-primary/30">
      <div className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold tracking-widest uppercase text-sm font-sans block mb-2">Visual Journey</span>
          <h1 className="text-5xl md:text-6xl font-display mb-6">Our Gallery</h1>
          <p className="text-xl text-muted font-sans max-w-3xl mx-auto">
            Explore moments captured from celebrations at TMR Banquets.
          </p>
        </div>
        <MasonryGallery />
      </div>
    </div>
  );
};

export default Gallery;
