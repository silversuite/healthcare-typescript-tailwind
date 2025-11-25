import React, { Children } from 'react';
import { Calendar, Shield, Clock, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
const container = {
  hidden: {
    opacity: 0
  },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3
    }
  }
};
const item = {
  hidden: {
    opacity: 0,
    y: 20
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};
export function Hero() {
  return <section className="relative pt-32 pb-20 bg-gradient-to-br from-cream via-ivory to-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-navy/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item} className="inline-block mb-6">
              <span className="px-4 py-2 bg-gold/10 text-gold-dark rounded-full text-sm font-semibold tracking-wide">
                PREMIUM HEALTHCARE EXCELLENCE
              </span>
            </motion.div>

            <motion.h1 variants={item} className="text-6xl lg:text-7xl font-serif font-bold text-navy leading-[1.1] mb-6">
              Elevating Your
              <span className="block text-gold mt-2">Wellness Journey</span>
            </motion.h1>

            <motion.p variants={item} className="text-xl text-navy-light/80 mb-10 leading-relaxed max-w-xl">
              Experience healthcare redefined through personalized attention,
              cutting-edge expertise, and an unwavering commitment to your
              wellbeing.
            </motion.p>

            <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 mb-16">
              <motion.button whileHover={{
              scale: 1.02
            }} whileTap={{
              scale: 0.98
            }} className="group bg-gradient-to-r from-gold to-gold-light text-navy px-8 py-4 rounded-full font-semibold text-lg shadow-luxury hover:shadow-luxury-lg transition-all flex items-center justify-center gap-2">
                Schedule Consultation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button whileHover={{
              scale: 1.02
            }} whileTap={{
              scale: 0.98
            }} className="border-2 border-navy text-navy px-8 py-4 rounded-full font-semibold text-lg hover:bg-navy hover:text-white transition-all">
                Explore Services
              </motion.button>
            </motion.div>

            <motion.div variants={item} className="grid grid-cols-3 gap-8">
              <div className="flex flex-col">
                <div className="w-12 h-12 bg-navy/5 rounded-2xl flex items-center justify-center mb-3">
                  <Calendar className="w-6 h-6 text-gold" />
                </div>
                <div className="font-semibold text-navy">Same-Day Care</div>
                <div className="text-sm text-navy-light/70">
                  Immediate appointments
                </div>
              </div>

              <div className="flex flex-col">
                <div className="w-12 h-12 bg-navy/5 rounded-2xl flex items-center justify-center mb-3">
                  <Shield className="w-6 h-6 text-gold" />
                </div>
                <div className="font-semibold text-navy">Board Certified</div>
                <div className="text-sm text-navy-light/70">
                  Expert physicians
                </div>
              </div>

              <div className="flex flex-col">
                <div className="w-12 h-12 bg-navy/5 rounded-2xl flex items-center justify-center mb-3">
                  <Clock className="w-6 h-6 text-gold" />
                </div>
                <div className="font-semibold text-navy">24/7 Support</div>
                <div className="text-sm text-navy-light/70">
                  Always available
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div initial={{
          opacity: 0,
          scale: 0.95
        }} animate={{
          opacity: 1,
          scale: 1
        }} transition={{
          duration: 0.8,
          delay: 0.4,
          ease: [0.22, 1, 0.36, 1]
        }} className="relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-luxury-lg">
              <img src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&h=1000&fit=crop" alt="Healthcare professional" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/20 to-transparent" />
            </div>

            <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: 0.8
          }} className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-luxury-lg">
              <div className="text-5xl font-serif font-bold text-gold mb-2">
                15+
              </div>
              <div className="text-navy-light font-medium">
                Years of Excellence
              </div>
              <div className="text-sm text-navy-light/60 mt-1">
                Trusted by thousands
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>;
}