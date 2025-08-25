import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaChevronDown } from 'react-icons/fa';

const SearchBox: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'acheter' | 'louer'>('acheter');
  
  const tabVariants = {
    active: {
      color: '#ffffff',
      backgroundColor: '#1E3A8A',
      transition: {
        duration: 0.3
      }
    },
    inactive: {
      color: '#1E3A8A',
      backgroundColor: '#ffffff',
      transition: {
        duration: 0.3
      }
    }
  };

  const inputVariants = {
    focus: {
      boxShadow: '0 0 0 3px rgba(66, 153, 225, 0.5)',
      transition: {
        duration: 0.2
      }
    }
  };

  return (
    <motion.div 
      className="bg-white rounded-2xl shadow-xl overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      {/* Tabs */}
      <div className="flex border-b">
        <motion.button
          className={`flex-1 py-4 px-6 text-center font-medium text-lg focus:outline-none`}
          variants={tabVariants}
          animate={activeTab === 'acheter' ? 'active' : 'inactive'}
          onClick={() => setActiveTab('acheter')}
        >
          Acheter
        </motion.button>
        <motion.button
          className={`flex-1 py-4 px-6 text-center font-medium text-lg focus:outline-none`}
          variants={tabVariants}
          animate={activeTab === 'louer' ? 'active' : 'inactive'}
          onClick={() => setActiveTab('louer')}
        >
          Louer
        </motion.button>
      </div>

      {/* Search Form */}
      <div className="p-6">
        <form onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Location */}
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Destination</label>
              <motion.div 
                className="relative"
                whileFocus="focus"
                variants={inputVariants}
              >
                <input
                  type="text"
                  placeholder="Ville ou île..."
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 px-4 text-gray-700 focus:outline-none focus:border-blue-500"
                />
              </motion.div>
            </div>

            {/* Type de bien */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type de bien</label>
              <motion.div 
                className="relative"
                whileFocus="focus"
                variants={inputVariants}
              >
                <select className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 px-4 text-gray-700 appearance-none focus:outline-none focus:border-blue-500">
                  <option>Tous les biens</option>
                  <option>Appartement</option>
                  <option>Maison</option>
                  <option>Villa</option>
                  <option>Terrain</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                  <FaChevronDown className="text-gray-400" />
                </div>
              </motion.div>
            </div>

            {/* Budget */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Budget max</label>
              <motion.div 
                className="relative"
                whileFocus="focus"
                variants={inputVariants}
              >
                <select className="w-full bg-gray-50 border border-gray-200 rounded-lg py-3 px-4 text-gray-700 appearance-none focus:outline-none focus:border-blue-500">
                  <option>Tout budget</option>
                  <option>100 000 €</option>
                  <option>200 000 €</option>
                  <option>300 000 €</option>
                  <option>500 000 €</option>
                  <option>750 000 €</option>
                  <option>1 000 000 €</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                  <FaChevronDown className="text-gray-400" />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Advanced filters */}
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Chambres */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Chambres min.</label>
              <motion.div 
                className="relative"
                whileFocus="focus"
                variants={inputVariants}
              >
                <select className="w-full bg-gray-50 border border-gray-200 rounded-lg py-2 px-4 text-gray-700 appearance-none focus:outline-none focus:border-blue-500">
                  <option>Toutes</option>
                  <option>1+</option>
                  <option>2+</option>
                  <option>3+</option>
                  <option>4+</option>
                  <option>5+</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                  <FaChevronDown className="text-gray-400" />
                </div>
              </motion.div>
            </div>

            {/* Salle de bains */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Salles de bains min.</label>
              <motion.div 
                className="relative"
                whileFocus="focus"
                variants={inputVariants}
              >
                <select className="w-full bg-gray-50 border border-gray-200 rounded-lg py-2 px-4 text-gray-700 appearance-none focus:outline-none focus:border-blue-500">
                  <option>Toutes</option>
                  <option>1+</option>
                  <option>2+</option>
                  <option>3+</option>
                  <option>4+</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                  <FaChevronDown className="text-gray-400" />
                </div>
              </motion.div>
            </div>

            {/* Surface */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Surface min. (m²)</label>
              <motion.div 
                className="relative"
                whileFocus="focus"
                variants={inputVariants}
              >
                <select className="w-full bg-gray-50 border border-gray-200 rounded-lg py-2 px-4 text-gray-700 appearance-none focus:outline-none focus:border-blue-500">
                  <option>Toutes</option>
                  <option>50+ m²</option>
                  <option>100+ m²</option>
                  <option>150+ m²</option>
                  <option>200+ m²</option>
                  <option>300+ m²</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none">
                  <FaChevronDown className="text-gray-400" />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-medium flex items-center justify-center space-x-2"
            whileHover={{ scale: 1.01, backgroundColor: "#1D4ED8" }}
            whileTap={{ scale: 0.98 }}
          >
            <FaSearch />
            <span>Rechercher</span>
          </motion.button>
        </form>
      </div>
    </motion.div>
  );
};

export default SearchBox;
