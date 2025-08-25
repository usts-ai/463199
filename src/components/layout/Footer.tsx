import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';

const Footer: React.FC = () => {
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    }
  };
  
  const staggerChildren = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const iconAnimation = {
    rest: { scale: 1 },
    hover: { scale: 1.2, rotate: 5 }
  };

  return (
    <footer className="bg-gradient-to-r from-blue-900 to-blue-800 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerChildren}
        >
          {/* Colonne 1: À propos */}
          <motion.div variants={fadeIn}>
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <span className="mr-2">Cap</span>
              <motion.span 
                className="text-blue-300"
                animate={{ 
                  y: [0, -2, 0, 2, 0],
                  transition: { 
                    repeat: Infinity, 
                    duration: 2, 
                    ease: "easeInOut" 
                  }
                }}
              >
                Vert
              </motion.span>
              <span>Immo</span>
            </h3>
            <p className="text-blue-100 mb-4">
              Votre partenaire de confiance pour l'achat et la location de biens immobiliers au Cap Vert depuis la France. Des opportunités exclusives pour investir dans un paradis tropical.
            </p>
            <motion.div 
              className="flex space-x-3 mt-6"
              variants={staggerChildren}
            >
              {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="bg-white/10 hover:bg-blue-700 rounded-full w-10 h-10 flex items-center justify-center transition-colors duration-300"
                  variants={fadeIn}
                  whileHover="hover"
                  initial="rest"
                  animate="rest"
                >
                  <motion.div variants={iconAnimation}>
                    <Icon className="text-white" />
                  </motion.div>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Colonne 2: Liens Rapides */}
          <motion.div variants={fadeIn}>
            <h3 className="text-xl font-bold mb-4 relative">
              Liens Rapides
              <motion.div 
                className="absolute bottom-0 left-0 h-1 bg-blue-300 rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: '2rem' }}
                viewport={{ once: true }}
              />
            </h3>
            <motion.ul 
              className="space-y-2"
              variants={staggerChildren}
            >
              {['Accueil', 'Acheter', 'Louer', 'Nos Services', 'À propos', 'Témoignages', 'Contact'].map((item, index) => (
                <motion.li key={index} variants={fadeIn}>
                  <a 
                    href="#" 
                    className="text-blue-100 hover:text-white transition-colors duration-200 flex items-center"
                  >
                    <motion.span
                      className="mr-2 text-xs"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1, x: 2 }}
                    >
                      ›
                    </motion.span>
                    {item}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Colonne 3: Destinations */}
          <motion.div variants={fadeIn}>
            <h3 className="text-xl font-bold mb-4 relative">
              Destinations
              <motion.div 
                className="absolute bottom-0 left-0 h-1 bg-blue-300 rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: '2rem' }}
                viewport={{ once: true }}
              />
            </h3>
            <motion.ul 
              className="space-y-2"
              variants={staggerChildren}
            >
              {['Île de Sal', 'Île de Boa Vista', 'Île de Santiago', 'Île de São Vicente', 'Île de Santo Antão'].map((item, index) => (
                <motion.li key={index} variants={fadeIn}>
                  <a 
                    href="#" 
                    className="text-blue-100 hover:text-white transition-colors duration-200 flex items-center"
                  >
                    <motion.span
                      className="mr-2 text-xs"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1, x: 2 }}
                    >
                      ›
                    </motion.span>
                    {item}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Colonne 4: Contact */}
          <motion.div variants={fadeIn}>
            <h3 className="text-xl font-bold mb-4 relative">
              Nous Contacter
              <motion.div 
                className="absolute bottom-0 left-0 h-1 bg-blue-300 rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: '2rem' }}
                viewport={{ once: true }}
              />
            </h3>
            <motion.div 
              className="space-y-4"
              variants={staggerChildren}
            >
              <motion.div variants={fadeIn} className="flex items-start">
                <FaMapMarkerAlt className="mt-1 mr-3 text-blue-300" />
                <span className="text-blue-100">123 Avenue des Champs-Élysées, 75008 Paris, France</span>
              </motion.div>
              <motion.div variants={fadeIn} className="flex items-center">
                <FaPhone className="mr-3 text-blue-300" />
                <span className="text-blue-100">+33 1 23 45 67 89</span>
              </motion.div>
              <motion.div variants={fadeIn} className="flex items-center">
                <FaEnvelope className="mr-3 text-blue-300" />
                <span className="text-blue-100">contact@capvertimmo.com</span>
              </motion.div>
              <motion.form 
                className="mt-4"
                variants={fadeIn}
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="relative">
                  <input 
                    type="email" 
                    placeholder="Votre email" 
                    className="w-full bg-white/10 border border-blue-700 rounded-lg py-2 px-4 text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-300"
                  />
                  <motion.button 
                    type="submit" 
                    className="absolute right-0 top-0 h-full px-4 bg-blue-600 rounded-r-lg text-white"
                    whileHover={{ backgroundColor: "#1E40AF" }}
                    whileTap={{ scale: 0.95 }}
                  >
                    OK
                  </motion.button>
                </div>
              </motion.form>
            </motion.div>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="border-t border-blue-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-blue-200 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <p>&copy; {new Date().getFullYear()} CapVertImmo. Tous droits réservés.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Conditions d'utilisation</a>
            <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
            <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
