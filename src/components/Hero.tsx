import React from 'react';
import Button from './ui/Button';

interface HeroProps {
  title: string;
  subtitle: string;
  mediaUrl: string;
  mediaType: 'video' | 'image';
  primaryCta: { text: string; onClick: () => void };
  secondaryCta: { text: string; url: string };
}

const Hero: React.FC<HeroProps> = ({
  title,
  subtitle,
  mediaUrl,
  mediaType,
  primaryCta,
  secondaryCta,
}) => {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {mediaType === 'video' ? (
        <video
          src={mediaUrl}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
      ) : (
        <img
          src={mediaUrl}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      <div className="relative z-10 h-full flex flex-col justify-end pb-24 px-4 max-w-7xl mx-auto">
        <div className="max-w-3xl animate-[fade-up_0.6s_cubic-bezier(0.16,1,0.3,1)_forwards]">
          <h1 className="text-5xl md:text-7xl font-display text-white mb-6 leading-tight">
            {title}
          </h1>
          <p className="text-xl md:text-2xl font-sans text-white/90 mb-10 leading-relaxed">
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={primaryCta.onClick}>{primaryCta.text}</Button>
            <a
              href={secondaryCta.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 border border-white text-white hover:bg-white hover:text-secondary transition-all duration-300 font-sans tracking-wide text-sm font-medium text-center"
            >
              {secondaryCta.text}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
