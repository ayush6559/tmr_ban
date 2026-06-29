import React from 'react';

interface FeatureCardProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description }) => {
  return (
    <div className="bg-white p-8 border border-gray-100 hover:border-primary/30 transition-colors duration-300">
      {icon && (
        <div className="text-primary text-4xl mb-6" aria-hidden="true">
          {icon}
        </div>
      )}
      <h3 className="text-2xl font-display mb-3 text-secondary">{title}</h3>
      <p className="text-muted font-sans leading-relaxed">{description}</p>
    </div>
  );
};

export default FeatureCard;
