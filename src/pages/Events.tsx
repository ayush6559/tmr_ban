import React from 'react';
import { Link } from 'react-router-dom';

const Events: React.FC = () => {
  const eventTypes = [
    {
      slug: 'weddings',
      title: 'Weddings',
      description: 'From intimate ceremonies to grand celebrations, we create magical moments.',
      image: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=wedding%20ceremony%20setup%20romantic%20decoration&image_size=square_hd',
    },
    {
      slug: 'corporate',
      title: 'Corporate Events',
      description: 'Professional spaces for conferences, galas, and corporate celebrations.',
      image: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=corporate%20event%20hall%20business%20conference&image_size=square_hd',
    },
    {
      slug: 'private',
      title: 'Private Celebrations',
      description: 'Birthdays, anniversaries, and special moments deserve extraordinary venues.',
      image: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=birthday%20party%20decor%20colorful%20celebration&image_size=square_hd',
    },
  ];

  return (
    <div className="w-full min-h-screen selection:bg-primary/30">
      <div className="py-24 px-4 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold tracking-widest uppercase text-sm font-sans block mb-2">Our Services</span>
          <h1 className="text-5xl md:text-6xl font-display mb-6">Event Types</h1>
          <p className="text-xl text-muted font-sans max-w-3xl mx-auto">
            Discover our specialized event packages tailored for every occasion.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {eventTypes.map((event) => (
            <Link
              key={event.slug}
              to={`/events/${event.slug}`}
              className="group"
            >
              <div className="relative overflow-hidden mb-4">
                <img 
                  src={event.image} 
                  alt={event.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="text-2xl font-display mb-2 group-hover:text-primary transition-colors">
                {event.title}
              </h3>
              <p className="text-muted font-sans">{event.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Events;
