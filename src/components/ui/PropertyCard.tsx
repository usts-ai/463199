import React from 'react';
import { motion } from 'framer-motion';
import { Property } from '../../types';
import { FaBed, FaBath, FaRulerCombined, FaMapMarkerAlt } from 'react-icons/fa';

interface PropertyCardProps {
  property: Property;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    <motion.div 
      className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
    >
      <div className="relative">
        {/* Badge pour les propriétés mises en avant */}
        {property.isPromoted && (
          <div className="absolute top-4 left-4 bg-blue-600 text-white text-xs uppercase font-semibold py-1 px-3 rounded-full z-10">
            {property.type === 'vente' ? 'Coup de cœur' : 'Recommandé'}
          </div>
        )}
        
        {/* Type de transaction */}
        <div className="absolute top-4 right-4 bg-white/90 text-blue-800 text-xs uppercase font-bold py-1 px-3 rounded-full z-10">
          {property.type === 'vente' ? 'À vendre' : 'À louer'}
        </div>
        
        {/* Image principale */}
        <div className="relative h-56 overflow-hidden">
          <motion.img
            src={property.images[0]}
            alt={property.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          />
          {/* Overlay gradient pour le texte */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
        </div>
      </div>

      <div className="p-5">
        {/* Prix */}
        <div className="mb-3">
          <span className="text-xl font-bold text-blue-900">{property.price.toLocaleString()} {property.currency}</span>
          {property.type === 'location' && <span className="text-gray-600 text-sm"> /mois</span>}
        </div>

        {/* Titre */}
        <h3 className="font-bold text-lg mb-2 text-gray-800 line-clamp-1">{property.title}</h3>
        
        {/* Localisation */}
        <div className="flex items-center mb-4 text-gray-600">
          <FaMapMarkerAlt className="mr-1 text-blue-500" />
          <span className="text-sm">{property.location}</span>
        </div>

        {/* Caractéristiques */}
        <div className="flex items-center justify-between text-gray-600 border-t border-gray-100 pt-3">
          <div className="flex items-center">
            <FaBed className="text-blue-500 mr-1" />
            <span className="text-sm">{property.bedrooms} ch.</span>
          </div>
          <div className="flex items-center">
            <FaBath className="text-blue-500 mr-1" />
            <span className="text-sm">{property.bathrooms} sdb</span>
          </div>
          <div className="flex items-center">
            <FaRulerCombined className="text-blue-500 mr-1" />
            <span className="text-sm">{property.area} m²</span>
          </div>
        </div>
      </div>

      {/* Bouton */}
      <div className="px-5 pb-5">
        <motion.button
          className="w-full bg-gradient-to-r from-blue-700 to-blue-900 text-white py-2 rounded-lg font-medium"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Voir les détails
        </motion.button>
      </div>
    </motion.div>
  );
};

export default PropertyCard;
