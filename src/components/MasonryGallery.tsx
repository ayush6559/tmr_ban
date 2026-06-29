import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  aspectClass: string;
}

interface MasonryGalleryProps {
  limit?: number;
}

// Sample mock data mapped to represent varied visual aspects
const MOCK_IMAGES: GalleryImage[] = [
  { id: '1', src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=grand%20ballroom%20setup%20elegant%20event%20space&image_size=square_hd', alt: 'Grand Ballroom Setup', aspectClass: 'aspect-square' },
  { id: '2', src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=bespoke%20table%20setting%20detail%20fine%20dining&image_size=landscape_16_9', alt: 'Bespoke Table Setting Detail', aspectClass: 'aspect-video' },
  { id: '3', src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=chandelier%20illumination%20luxury%20light%20fixture&image_size=portrait_4_3', alt: 'Chandelier Illumination Close-up', aspectClass: 'aspect-[3/4]' },
  { id: '4', src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=outdoor%20entryway%20design%20event%20venue&image_size=landscape_4_3', alt: 'Outdoor Entryway Design', aspectClass: 'aspect-[4/3]' },
  { id: '5', src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=buffet%20platter%20composition%20food%20catering&image_size=square_hd', alt: 'Buffet Platter Composition', aspectClass: 'aspect-square' },
  { id: '6', src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=live%20stage%20lighting%20array%20concert&image_size=portrait_16_9', alt: 'Live Stage Lighting Array', aspectClass: 'aspect-[9/16]' },
  { id: '7', src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=wedding%20ceremony%20setup%20romantic%20decoration&image_size=landscape_16_9', alt: 'Wedding Ceremony Setup', aspectClass: 'aspect-video' },
  { id: '8', src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=corporate%20event%20hall%20business%20conference&image_size=square_hd', alt: 'Corporate Event Hall', aspectClass: 'aspect-square' },
  { id: '9', src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=birthday%20party%20decor%20colorful%20celebration&image_size=portrait_4_3', alt: 'Birthday Party Decor', aspectClass: 'aspect-[3/4]' },
  { id: '10', src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=venue%20interior%20view%20modern%20ballroom&image_size=landscape_4_3', alt: 'Venue Interior View', aspectClass: 'aspect-[4/3]' },
  { id: '11', src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=event%20preparation%20decorating%20venue&image_size=square_hd', alt: 'Event Preparation', aspectClass: 'aspect-square' },
  { id: '12', src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=wedding%20reception%20elegant%20celebration&image_size=portrait_16_9', alt: 'Wedding Reception', aspectClass: 'aspect-[9/16]' }
];

const MasonryGallery: React.FC<MasonryGalleryProps> = ({ limit }) => {
  const [activeImage, setActiveImage] = useState<GalleryImage | null>(null);
  const displaySet = limit ? MOCK_IMAGES.slice(0, limit) : MOCK_IMAGES;

  return (
    <div className="relative">
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 [column-fill:_balance]">
        {displaySet.map((img) => (
          <motion.div
            key={img.id}
            className="break-inside-avoid overflow-hidden rounded-sm cursor-pointer relative group bg-neutral-900"
            onClick={() => setActiveImage(img)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5 }}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-500 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
              <p className="text-white font-sans text-sm tracking-wide font-medium">{img.alt}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {activeImage && (
          <motion.div
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 cursor-zoom-out"
            onClick={() => setActiveImage(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
          >
            <button
              className="absolute top-6 right-6 text-white text-3xl font-sans pointer-events-none"
              aria-label="Exit Viewer Mode"
            >
              &times;
            </button>
            <motion.img
              src={activeImage.src}
              alt={activeImage.alt}
              className="max-w-full max-h-[90vh] object-contain rounded-xs"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MasonryGallery;
