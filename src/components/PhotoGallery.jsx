import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Autoplay } from 'swiper/modules';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

const photos = [
  
  "../first.jpg",
  "../sec.jpg",
  "../1.jpg",
  "../2.jpg",
  "../3.jpg",
  "../4.jpg",
  "../5.jpg",
  
];

const PhotoGallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section className="py-20 px-4 bg-black/30">
      <div className="container mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl md:text-4xl font-cinzel text-white mb-2">A Look Through the Years</h3>
          <p className="text-gold font-inter">From childhood to today, each moment has been part of an amazing journey.</p>
        </motion.div>

        <Swiper
          effect={'coverflow'}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={'auto'}
          coverflowEffect={{
            rotate: 50,
            stretch: 0,
            depth: 100,
            modifier: 1,
            slideShadows: true,
          }}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          modules={[EffectCoverflow, Pagination, Autoplay]}
          className="w-full max-w-5xl py-10"
        >
          {photos.map((src, index) => (
            <SwiperSlide key={index} className="w-64 h-80 md:w-80 md:h-96  flex justify-center items-center ">
              <div 
                className=" h-sm rounded-2xl overflow-hidden  border-2 border-gold/20 cursor-pointer flex justify-center items-center"
                onClick={() => setSelectedImage(src)}
              >
                <img src={src} alt={`Memory ${index + 1}`} className="w-xl h-sm object-cover" />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div> 

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white hover:text-gold transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={selectedImage}
              alt="Enlarged memory"
              className="max-w-full max-h-[90vh] rounded-lg border-2 border-gold/50 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PhotoGallery;
