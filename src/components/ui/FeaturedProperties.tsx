import React, { useState } from 'react';
import { motion } from 'framer-motion';
import PropertyCard from './PropertyCard';
import { properties } from '../../data/properties';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const FeaturedProperties: React.FC = () => {
  const promotedProperties = properties.filter(property => property.isPromoted);
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prevIndex) => 
      prevIndex === Math.ceil(promotedProperties.length / 3) - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setActiveIndex((prevIndex) => 
      prevIndex === 0 ? Math.ceil(promotedProperties.length / 3) - 1 : prevIndex - 1
    );
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Nos biens <span className="text-blue-600">en vedette</span></h2>
            <p className="mt-2 text-gray-600 max-w-2xl">
              Découvrez notre sélection exclusive de propriétés au Cap Vert. Des opportunités d'investissement uniques dans un paradis tropical.
            </p>
          </motion.div>
          
          <div className="flex space-x-2 mt-4 md:mt-0">
            <motion.button
              onClick={prevSlide}
              className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaChevronLeft />
            </motion.button>
            <motion.button
              onClick={nextSlide}
              className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-blue-600 hover:text-white transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <FaChevronRight />
            </motion.button>
          </div>
        </div>
        
        <div className="relative overflow-hidden">
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: 1,
              x: `-${activeIndex * 100}%` 
            }}
            transition={{ duration: 0.5, type: 'tween' }}
          >
            {promotedProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </motion.div>
        </div>
        
        {/* Indicator dots */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: Math.ceil(promotedProperties.length / 3) }).map((_, index) => (
            <motion.button
              key={index}
              className={`w-3 h-3 rounded-full ${
                activeIndex === index ? 'bg-blue-600' : 'bg-gray-300'
              }`}
              onClick={() => setActiveIndex(index)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.8 }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
