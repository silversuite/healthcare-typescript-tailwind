import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
const testimonials = [{
  name: 'Sarah Johnson',
  role: 'Patient',
  content: 'The level of care and attention I received was extraordinary. Every member of the team made me feel valued and heard throughout my entire treatment journey.',
  rating: 5,
  image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
}, {
  name: 'Michael Chen',
  role: 'Patient',
  content: 'Dr. Smith and the team provided exceptional care for my family. The facility is pristine, modern, and the appointment process is remarkably seamless.',
  rating: 5,
  image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
}, {
  name: 'Emily Rodriguez',
  role: 'Patient',
  content: 'I appreciate the personalized attention and thorough explanations. They take genuine time to answer questions and ensure complete understanding of treatment plans.',
  rating: 5,
  image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
}];
export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const next = () => setCurrentIndex(prev => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex(prev => (prev - 1 + testimonials.length) % testimonials.length);
  return <section id="testimonials" className="py-24 bg-navy relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6
      }} className="text-center mb-16">
          <span className="text-gold font-semibold tracking-wide uppercase text-sm mb-3 block">
            Patient Testimonials
          </span>
          <h2 className="text-5xl font-serif font-bold text-white mb-6">
            What Our Patients Say
          </h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
            Real experiences from the people we're honored to serve
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div key={currentIndex} initial={{
              opacity: 0,
              x: 100
            }} animate={{
              opacity: 1,
              x: 0
            }} exit={{
              opacity: 0,
              x: -100
            }} transition={{
              duration: 0.5,
              ease: [0.22, 1, 0.36, 1]
            }} className="bg-white/5 backdrop-blur-sm rounded-3xl p-12 border border-white/10">
                <div className="flex gap-1 mb-8">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => <Star key={i} className="w-6 h-6 text-gold fill-gold" />)}
                </div>

                <p className="text-2xl text-white/90 mb-10 leading-relaxed font-light">
                  "{testimonials[currentIndex].content}"
                </p>

                <div className="flex items-center gap-4">
                  <img src={testimonials[currentIndex].image} alt={testimonials[currentIndex].name} className="w-16 h-16 rounded-full object-cover ring-2 ring-gold/50" />
                  <div>
                    <div className="text-xl font-semibold text-white">
                      {testimonials[currentIndex].name}
                    </div>
                    <div className="text-white/60">
                      {testimonials[currentIndex].role}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-4 mt-8">
              <motion.button whileHover={{
              scale: 1.05
            }} whileTap={{
              scale: 0.95
            }} onClick={prev} className="w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-colors border border-white/10">
                <ChevronLeft className="w-6 h-6 text-white" />
              </motion.button>

              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => <button key={index} onClick={() => setCurrentIndex(index)} className={`h-2 rounded-full transition-all ${index === currentIndex ? 'w-8 bg-gold' : 'w-2 bg-white/30'}`} />)}
              </div>

              <motion.button whileHover={{
              scale: 1.05
            }} whileTap={{
              scale: 0.95
            }} onClick={next} className="w-12 h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center transition-colors border border-white/10">
                <ChevronRight className="w-6 h-6 text-white" />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>;
}