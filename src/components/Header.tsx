import React, { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  return <motion.header initial={{
    y: -100
  }} animate={{
    y: 0
  }} transition={{
    duration: 0.6,
    ease: [0.22, 1, 0.36, 1]
  }} className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-luxury' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-gradient-to-br from-gold to-gold-dark rounded-xl flex items-center justify-center shadow-lg">
              <Heart className="w-6 h-6 text-navy" fill="currentColor" />
            </div>
            <span className="text-2xl font-serif font-semibold text-navy">
              HealthCare Plus
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-10">
            <button onClick={() => scrollToSection('services')} className="text-navy-light hover:text-gold transition-colors font-medium">
              Services
            </button>
            <button onClick={() => scrollToSection('about')} className="text-navy-light hover:text-gold transition-colors font-medium">
              About
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="text-navy-light hover:text-gold transition-colors font-medium">
              Testimonials
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-navy-light hover:text-gold transition-colors font-medium">
              Contact
            </button>
          </nav>

          <motion.button whileHover={{
          scale: 1.02
        }} whileTap={{
          scale: 0.98
        }} className="bg-gradient-to-r from-gold to-gold-light text-navy px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all">
            Book Appointment
          </motion.button>
        </div>
      </div>
    </motion.header>;
}