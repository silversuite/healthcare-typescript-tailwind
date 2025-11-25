import React from 'react';
import { Award, Users, Clock, Shield } from 'lucide-react';
import { motion } from 'framer-motion';
const features = [{
  icon: Award,
  title: 'Expert Physicians',
  description: 'Board-certified specialists with decades of combined experience and unwavering dedication'
}, {
  icon: Users,
  title: 'Patient-Centered',
  description: 'Personalized care plans meticulously crafted around your unique health journey'
}, {
  icon: Clock,
  title: 'Convenient Access',
  description: 'Extended hours and same-day appointments designed around your busy lifestyle'
}, {
  icon: Shield,
  title: 'Advanced Technology',
  description: 'State-of-the-art medical equipment and innovative treatment methodologies'
}];
export function WhyChooseUs() {
  return <section id="about" className="py-24 bg-gradient-to-br from-cream to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{
          opacity: 0,
          x: -30
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1]
        }}>
            <span className="text-gold font-semibold tracking-wide uppercase text-sm mb-3 block">
              Excellence in Healthcare
            </span>
            <h2 className="text-5xl font-serif font-bold text-navy mb-6 leading-tight">
              Why Choose HealthCare Plus?
            </h2>
            <p className="text-lg text-navy-light/70 mb-10 leading-relaxed">
              We're committed to providing exceptional healthcare with
              compassion, expertise, and an unwavering focus on your wellbeing.
              Our team of dedicated professionals is here to support every
              aspect of your health journey.
            </p>

            <div className="space-y-6">
              {features.map((feature, index) => <motion.div key={feature.title} initial={{
              opacity: 0,
              x: -20
            }} whileInView={{
              opacity: 1,
              x: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6,
              delay: index * 0.1
            }} className="flex gap-5">
                  <div className="w-14 h-14 bg-gradient-to-br from-gold to-gold-dark rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <feature.icon className="w-7 h-7 text-navy" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-navy mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-navy-light/70 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>)}
            </div>
          </motion.div>

          <motion.div initial={{
          opacity: 0,
          x: 30
        }} whileInView={{
          opacity: 1,
          x: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1]
        }} className="grid grid-cols-2 gap-6">
            <div className="space-y-6">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-luxury">
                <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=600&fit=crop" alt="Medical facility" className="w-full h-full object-cover" />
              </div>
              <motion.div initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6,
              delay: 0.3
            }} className="bg-gradient-to-br from-gold to-gold-dark text-navy p-8 rounded-2xl shadow-luxury">
                <div className="text-4xl font-serif font-bold mb-2">50K+</div>
                <div className="text-navy/80 font-medium">Patients Treated</div>
              </motion.div>
            </div>
            <div className="space-y-6 pt-12">
              <motion.div initial={{
              opacity: 0,
              y: 20
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true
            }} transition={{
              duration: 0.6,
              delay: 0.2
            }} className="bg-gradient-to-br from-navy to-navy-light text-white p-8 rounded-2xl shadow-luxury">
                <div className="text-4xl font-serif font-bold mb-2">98%</div>
                <div className="text-white/80 font-medium">
                  Satisfaction Rate
                </div>
              </motion.div>
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-luxury">
                <img src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=600&fit=crop" alt="Healthcare team" className="w-full h-full object-cover" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>;
}