import React from 'react';

interface PackageTier {
  name: string;
  cost: string;
  amenities: string[];
  highlighted: boolean;
}

const PACKAGES: PackageTier[] = [
  {
    name: 'Silver',
    cost: '₹XX,XXX',
    amenities: [
      'Banquet hall access',
      'Basic catering',
      '5-hour duration',
      'Standard decor',
      'Parking for 50 cars'
    ],
    highlighted: false,
  },
  {
    name: 'Gold',
    cost: '₹XX,XXX',
    amenities: [
      'Full venue access',
      'Premium catering',
      '8-hour duration',
      'Premium decor',
      'Parking for 100 cars',
      'Valet service'
    ],
    highlighted: true,
  },
  {
    name: 'Platinum',
    cost: '₹XX,XXX',
    amenities: [
      'Exclusive venue access',
      'Gourmet catering',
      'Unlimited duration',
      'Custom decor',
      'Parking for 150 cars',
      'Valet service',
      'Dedicated event manager'
    ],
    highlighted: false,
  },
];

const Packages: React.FC = () => {
  return (
    <div className="w-full min-h-screen selection:bg-primary/30">
      <div className="py-24 px-4 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold tracking-widest uppercase text-sm font-sans block mb-2">Pricing</span>
          <h1 className="text-5xl md:text-6xl font-display mb-6">Our Packages</h1>
          <p className="text-xl text-muted font-sans max-w-3xl mx-auto">
            Choose from our curated packages designed for every celebration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.name}
              className={`p-8 border transition-all duration-300 ${
                pkg.highlighted
                  ? 'border-primary bg-primary/5 scale-105'
                  : 'border-gray-200 bg-white'
              }`}
            >
              <h3 className="text-2xl font-display mb-2">{pkg.name}</h3>
              <div className="text-4xl font-display text-primary mb-8">{pkg.cost}</div>
              <ul className="space-y-4 mb-8">
                {pkg.amenities.map((amenity) => (
                  <li key={amenity} className="flex items-center gap-3 font-sans text-muted">
                    <span className="text-primary">✓</span>
                    {amenity}
                  </li>
                ))}
              </ul>
              <a
                href="/contact"
                className={`block text-center px-8 py-3.5 font-sans tracking-wide text-sm font-medium transition-all duration-300 ${
                  pkg.highlighted
                    ? 'bg-primary text-secondary hover:bg-primary/90'
                    : 'border border-secondary text-secondary hover:bg-secondary hover:text-white'
                }`}
              >
                Book Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Packages;
