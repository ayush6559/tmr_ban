import React from 'react';
import ContactForm from '../components/ContactForm';

const Contact: React.FC = () => {
  return (
    <div className="w-full min-h-screen selection:bg-primary/30">
      <div className="py-24 px-4 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold tracking-widest uppercase text-sm font-sans block mb-2">Get In Touch</span>
          <h1 className="text-5xl md:text-6xl font-display mb-6">Contact Us</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <ContactForm />
          </div>
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-display mb-4">Visit Us</h3>
              <p className="font-sans text-muted">
                Plot No. 42, Luxury Hospitality District<br />
                Hyderabad, Telangana 500032
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-display mb-4">Call Us</h3>
              <p className="font-sans text-muted">
                +91 74160 83848
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-display mb-4">Hours</h3>
              <p className="font-sans text-muted">
                Monday - Sunday: 9:00 AM - 10:00 PM
              </p>
            </div>
            <div className="overflow-hidden">
              <img 
              src="https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=venue%20interior%20view%20modern%20ballroom&image_size=landscape_16_9" 
              alt="TMR Banquets location map"
              className="w-full h-64 object-cover"
            />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
