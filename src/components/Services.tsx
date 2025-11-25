import React, { Children } from 'react';
import { Heart, Activity, Stethoscope, Users, Brain, Baby } from 'lucide-react';
import { motion } from 'framer-motion';
const services = [{
  icon: Heart,
  title: 'Cardiology',
  description: 'Comprehensive cardiovascular care with state-of-the-art diagnostics and treatment.',
  color: 'from-red-50 to-red-100/50'
}, {
  icon: Activity,
  title: 'Primary Care',
  description: 'Personalized preventive care and health management for optimal wellness.',
  color: 'from-blue-50 to-blue-100/50'
}, {
  icon: Stethoscope,
  title: 'Internal Medicine',
  description: 'Expert diagnosis and treatment of complex medical conditions with precision.',
  color: 'from-green-50 to-green-100/50'
}, {
  icon: Users,
  title: 'Family Medicine',
  description: 'Comprehensive healthcare for every generation, from infants to seniors.',
  color: 'from-purple-50 to-purple-100/50'
}, {
  icon: Brain,
  title: 'Neurology',
  description: 'Advanced neurological care combining expertise with cutting-edge technology.',
  color: 'from-indigo-50 to-indigo-100/50'
}, {
  icon: Baby,
  title: 'Pediatrics',
  description: 'Nurturing care for children with warmth, expertise, and family-centered approach.',
  color: 'from-pink-50 to-pink-100/50'
}];
const container = {
  hidden: {
    opacity: 0
  },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};
const item = {
  hidden: {
    opacity: 0,
    y: 30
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
export function Services() {
  return <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
      }} className="text-center mb-20">
          <span className="text-gold font-semibold tracking-wide uppercase text-sm mb-3 block">
            Comprehensive Care
          </span>
          <h2 className="text-5xl font-serif font-bold text-navy mb-6">
            Our Services
          </h2>
          <p className="text-xl text-navy-light/70 max-w-2xl mx-auto leading-relaxed">
            Exceptional healthcare services tailored to your unique needs and
            delivered with uncompromising excellence
          </p>
        </motion.div>

        <motion.div variants={container} initial="hidden" whileInView="show" viewport={{
        once: true,
        margin: '-100px'
      }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => <motion.div key={service.title} variants={item} whileHover={{
          y: -8
        }} transition={{
          duration: 0.3
        }} className="group relative bg-white rounded-2xl p-8 shadow-luxury hover:shadow-luxury-lg transition-all border border-navy/5">
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-gold/20 to-gold/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-gold" strokeWidth={1.5} />
                </div>

                <h3 className="text-2xl font-serif font-semibold text-navy mb-4">
                  {service.title}
                </h3>
                <p className="text-navy-light/70 leading-relaxed">
                  {service.description}
                </p>

                <div className="mt-6 flex items-center text-gold font-semibold text-sm group-hover:gap-2 transition-all">
                  Learn more
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                    →
                  </span>
                </div>
              </div>
            </motion.div>)}
        </motion.div>
      </div>
    </section>;
}