import React, { useState } from 'react';
import Button from './ui/Button';

interface FormDataPayload {
  name: string;
  email: string;
  phone: string;
  eventDate: string;
  guestCount: string;
  message: string;
}

interface ContactFormProps {
  onSubmit?: (data: FormDataPayload) => Promise<void>;
}

const ContactForm: React.FC<ContactFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState<FormDataPayload>({
    name: '',
    email: '',
    phone: '',
    eventDate: '',
    guestCount: '',
    message: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (onSubmit) {
      await onSubmit(formData);
    } else {
      console.log('Form submitted:', formData);
      alert('Thank you for your inquiry! We will contact you soon.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 border border-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label htmlFor="name" className="block font-sans text-sm font-medium mb-2 text-secondary">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-200 focus:border-primary focus:outline-none transition-colors"
          />
        </div>
        <div>
          <label htmlFor="email" className="block font-sans text-sm font-medium mb-2 text-secondary">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-200 focus:border-primary focus:outline-none transition-colors"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block font-sans text-sm font-medium mb-2 text-secondary">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-200 focus:border-primary focus:outline-none transition-colors"
          />
        </div>
        <div>
          <label htmlFor="eventDate" className="block font-sans text-sm font-medium mb-2 text-secondary">
            Event Date
          </label>
          <input
            type="date"
            id="eventDate"
            name="eventDate"
            value={formData.eventDate}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-200 focus:border-primary focus:outline-none transition-colors"
          />
        </div>
      </div>
      <div className="mb-6">
        <label htmlFor="guestCount" className="block font-sans text-sm font-medium mb-2 text-secondary">
          Estimated Guest Count
        </label>
        <input
          type="number"
          id="guestCount"
          name="guestCount"
          value={formData.guestCount}
          onChange={handleChange}
          required
          min="1"
          className="w-full px-4 py-3 border border-gray-200 focus:border-primary focus:outline-none transition-colors"
        />
      </div>
      <div className="mb-8">
        <label htmlFor="message" className="block font-sans text-sm font-medium mb-2 text-secondary">
          Additional Details
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-3 border border-gray-200 focus:border-primary focus:outline-none transition-colors"
        />
      </div>
      <Button type="submit" className="w-full md:w-auto">
        Submit Inquiry
      </Button>
    </form>
  );
};

export default ContactForm;
