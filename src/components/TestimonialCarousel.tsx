import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Review {
  id: string;
  quote: string;
  client: string;
  eventType: string;
}

interface TestimonialCarouselProps {
  reviews: Review[];
}

const TestimonialCarousel: React.FC<TestimonialCarouselProps> = ({ reviews }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextReview = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          <blockquote className="text-3xl md:text-4xl font-display mb-8 leading-relaxed text-secondary">
            "{reviews[currentIndex].quote}"
          </blockquote>
          <div className="flex items-center justify-center gap-3">
            <cite className="font-sans font-semibold text-secondary not-italic">
              {reviews[currentIndex].client}
            </cite>
            <span className="text-muted">•</span>
            <span className="font-sans text-muted">{reviews[currentIndex].eventType}</span>
          </div>
        </motion.div>
      </AnimatePresence>

      {reviews.length > 1 && (
        <div className="flex justify-center gap-4 mt-12">
          <button
            onClick={prevReview}
            className="p-3 border border-secondary/20 hover:border-primary hover:text-primary transition-all"
            aria-label="Previous review"
          >
            ←
          </button>
          <button
            onClick={nextReview}
            className="p-3 border border-secondary/20 hover:border-primary hover:text-primary transition-all"
            aria-label="Next review"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
};

export default TestimonialCarousel;
