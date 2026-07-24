import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiCloseLine } from 'react-icons/ri'

const OverlayMenu = ({isOpen, onClose}) => {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024;
  const origin = isMobile ? '95% 8%' : '50% 8%';
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{clipPath: `circle(0% at ${origin})`}}
          animate={{ clipPath: `circle(150% at ${origin})` }}
          exit={{ clipPath: `circle(0% at ${origin})` }}
          transition={{ duration: 0.7, ease:[0.4,0,0.2,1] }}
          style={{backgroundColor:"rgba(0,0,0,0.95)"}}
          origin={origin}
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-75 z-[100]"
          onClick={onClose}
        >  
        <button onClick={onClose} 
        className="absolute top-4 right-4 text-white text-3xl focus:outline-none"
        aria-label="Close menu">
          
          <RiCloseLine />
        </button>

        <ul className="text-white text-2xl space-y-6 text-center">
          {[
            { name: 'Home', href: '#home' },
            { name: 'About', href: '#about' },
            { name: 'Skills', href: '#skills' },
            { name: 'Projects', href: '#projects' },
            { name: 'Experience', href: '#experience' },
            { name: 'Testimonials', href: '#testimonials' },
            { name: 'Contact', href: '#contact' },
          ].map((item, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay:0.3 + index * 0.1 }}
            >
              <a href={`${item.href}`} onClick={onClose} className="text-white font-semibold hover:text-purple-500 transition-colors duration-300">
                {item.name}
              </a>
            </motion.li>
          ))
          }
        </ul>

        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default OverlayMenu;
